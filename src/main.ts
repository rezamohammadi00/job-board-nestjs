import { NestFactory, Reflector } from '@nestjs/core';
import {
  ValidationPipe,
  VersioningType,
  ClassSerializerInterceptor,
  Logger as NestLogger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino'; //✉️: pnpm add nestjs-pino pino-http
import { Env } from './config/env.schema.js';
import { swaggerConfig } from './config/swagger.config.js';
// import { loggerMiddleware } from './common/middleware/logger.middleware.js';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  //Request logger
  // app.use(loggerMiddleware);
  app.useLogger(app.get(Logger));

  //Set global prefix for the API
  app.setGlobalPrefix('api');

  //✉️: NestJS has built-in versioning support. URI versioning is one of the types it supports.
  //Enable versioning for the API
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  //ValidationPipe
  //✉️: pnpm add class-validator class-transformer
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  //✉️: Automatically strip @Exclude() fields (e.g., passwordHash) from all response objects
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  //Swagger
  swaggerConfig(app);

  const PORT = app.get(ConfigService<Env, true>).get('PORT', { infer: true });
  await app.listen(PORT);
  new NestLogger('Bootstrap').log(`Server running at http://localhost:${PORT}`);
}
await bootstrap();
