import { z } from 'zod';

export type Env = z.infer<typeof envSchema>;
export const envSchema = z.object({
  //APP
  NODE_ENV: z.enum(['development', 'production']),
  PORT: z.coerce.number(),
  //DB
  DATABASE_URL: z.string().min(1),
  //JWT
  JWT_ACCESS_TOKEN_SECRET: z.string().min(1),
  JWT_ACCESS_TOKEN_EXPIRES: z.string().min(1),
  JWT_REFRESH_TOKEN_SECRET: z.string().min(1),
  JWT_REFRESH_TOKEN_EXPIRES: z.string().min(1),
});
