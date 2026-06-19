import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from '../src/lib/schemas/index';

export function initDB() {
  if (!process.env.DATABASE_URL) throw Error("No database url set.")
  const client = postgres(process.env.DATABASE_URL);
  return drizzle(client, { schema });
}
