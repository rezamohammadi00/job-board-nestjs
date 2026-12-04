import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //Set global prefix for the API
  app.setGlobalPrefix('api');

  //Enable versioning for the API
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  //ValidationPipe(pnpm add class-validator class-transformer)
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

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
