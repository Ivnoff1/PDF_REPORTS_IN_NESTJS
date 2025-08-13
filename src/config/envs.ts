import 'dotenv/config';
import { z } from 'zod';

export const envSchema = z
  .object({
    PORT: z.string().min(1, 'El puerto es requerido.').transform(Number),
    DATABASE_URL: z.string().min(1, 'DATABASE is required.'),
  })
  .loose(); // Use .loose() instead of .passthrough()

const envParsed = envSchema.safeParse(process.env);

if (!envParsed.success) {
  console.error('❌ Config validation error:', envParsed.error.format());
  throw new Error('Invalid environment variables');
}

export const envs = {
  port: envParsed.data.PORT,
  databaseUrl: envParsed.data.DATABASE_URL,
};
