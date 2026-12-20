import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoggerModule } from 'nestjs-pino';
import { envSchema } from './config/env.schema.js';
import { buildPinoConfig } from './config/pino.config.js';
import { buildTypeormConfig } from './config/typeorm.config.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { JobsModule } from './modules/jobs/jobs.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { TagsModule } from './modules/tags/tags.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      envFilePath: process.env.ENV_FILE || '.env',
    }),
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: buildPinoConfig,
    }),
    //✉️: pnpm add @nestjs/typeorm typeorm pg
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: buildTypeormConfig,
    }),
    AuthModule,
    UsersModule,
    JobsModule,
    TagsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
