import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { AppLoggerService } from './logger.service';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: AppLoggerService) {}

  async catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : exception.message || 'Unknown error';

    const user = req.user
      ? { id: req.user['id'], email: req.user['email'] }
      : null;

    // LOG ERROR (console + file)
    await this.logger.error(`HTTP Exception`, {
      status,
      message,
      method: req.method,
      path: req.url,
      user,
    });

    // RESPONSE
    res.status(status).json({
      statusCode: status,
      message,
      method: req.method,
      path: req.url,
    });
  }
}
