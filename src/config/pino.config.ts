import { ConfigService } from '@nestjs/config';
import { Params } from 'nestjs-pino';
import { Env } from './env.schema.js';

export const buildPinoConfig = (config: ConfigService<Env, true>): Params => {
  const isProd = config.get('NODE_ENV', { infer: true }) === 'production';

  return {
    pinoHttp: {
      redact: [
        'req.headers.authorization',
        'req.headers.cookie', //✉️: covers cookies the client sends.
        'res.headers["set-cookie"]', //✉️: covers cookies your server sets.
      ],
      level: isProd ? 'info' : 'debug',
      transport: isProd
        ? undefined
        : {
            //✉️: pnpm add -D pino-pretty
            target: 'pino-pretty',
            options: { singleLine: true },
          },
      serializers: {
        req: (req) => ({ id: req.id, method: req.method, url: req.url }),
        res: (res) => ({ statusCode: res.statusCode }),
      },
      genReqId: (req, res) => {
        //✉️: Return custom request ID from headers or generate new UUID
        const id =
          req.headers['x-request-id']?.toString() || crypto.randomUUID();
        res.setHeader('X-Request-Id', id);
        return id;
      },
    },
  };
};
