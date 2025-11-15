import { Module } from '@nestjs/common';
import { LoggerModule as PinoModule } from 'nestjs-pino';
import { AppLoggerService } from './logger.service';
import { LoggingInterceptor } from './logging.interceptor';
import { GlobalExceptionFilter } from './global-exception.filter';

@Module({
  imports: [
    PinoModule.forRoot({
      pinoHttp: {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
          },
        },
      },
    }),
  ],
  providers: [AppLoggerService, LoggingInterceptor, GlobalExceptionFilter],
  exports: [AppLoggerService, LoggingInterceptor, GlobalExceptionFilter],
})
export class LoggerModule {}
