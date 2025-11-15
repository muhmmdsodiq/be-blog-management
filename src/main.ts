import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppLoggerService } from './logger/logger.service';
import { LoggingInterceptor } from './logger/logging.interceptor';
import { GlobalExceptionFilter } from './logger/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix('/api');

  const logger = app.get(AppLoggerService);
  const interceptor = app.get(LoggingInterceptor);
  const exceptionFilter = app.get(GlobalExceptionFilter);

  app.useLogger(logger);
  app.useGlobalInterceptors(interceptor);
  app.useGlobalFilters(exceptionFilter);

  const config = new DocumentBuilder()
    .setTitle('Blog Management API')
    .setDescription('API documentation for the Blog Management System')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT || 3000);
}
bootstrap();
