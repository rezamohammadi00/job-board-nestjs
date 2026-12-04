import { z } from 'zod';

export type Env = z.infer<typeof envSchema>;
export const envSchema = z.object({
  //APP
  NODE_ENV: z.enum(['development', 'production']),
  PORT: z.coerce.number(),
  //DB
  DATABASE_URL: z.string().min(1),
  //JWT
  //   JWT_SECRET: z.string().min(32),
  //   JWT_TTL: z.string().min(1),
});
