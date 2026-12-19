import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoggerModule } from 'nestjs-pino';
import { Env, envSchema } from './config/env.schema.js';
import { buildPinoConfig } from './config/pino.config.js';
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
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: buildPinoConfig,
    }),
    //✉️: pnpm add @nestjs/typeorm typeorm pg
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        type: 'postgres',
        url: config.get('DATABASE_URL', { infer: true }),
        synchronize: config.get('NODE_ENV', { infer: true }) !== 'production',
        autoLoadEntities: true,
        //✉️: logging: false,
      }),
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
