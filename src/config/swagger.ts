import { INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

//✉️: pnpm add @nestjs/swagger
export const swaggerConfig = (app: INestApplication) => {
  const config = new DocumentBuilder()
    .setTitle('Job Board API')
    .setDescription('Job Board API Description')
    .setVersion('1.0')
    .addBearerAuth() //✉️: the auth btn
    .addSecurityRequirements('bearer')
    .build();
  const documentFactory = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory); //✉️: endpoint of the doc
};
