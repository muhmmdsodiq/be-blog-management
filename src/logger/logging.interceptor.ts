import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { AppLoggerService } from './logger.service';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: AppLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const method = req.method;
    const url = req.url;

    const user = req.user ? { id: req.user.id, email: req.user.email } : null;

    const now = Date.now();

    this.logger.log(`Incoming request`, {
      method,
      url,
      body: req.body,
      user,
    });

    return next.handle().pipe(
      tap((response) => {
        this.logger.log(`Outgoing response`, {
          method,
          url,
          user,
          duration: `${Date.now() - now}ms`,
        });
      }),
    );
  }
}
