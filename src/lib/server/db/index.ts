import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '../../schemas/index.ts';
import { DATABASE_URL } from '$app/env/private';

// if (DATABASE_URL) throw new Error(`${DATABASE_URL} ????????`);

const client = postgres(DATABASE_URL);

export const db = drizzle(client, { schema });
export { single } from "./helpers/single"
