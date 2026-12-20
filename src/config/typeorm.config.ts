import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Env } from './env.schema.js';

export const buildTypeormConfig = (
  config: ConfigService<Env, true>,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  url: config.get('DATABASE_URL', { infer: true }),
  synchronize: config.get('NODE_ENV', { infer: true }) !== 'production',
  autoLoadEntities: true,
  //✉️: logging: false,
});
