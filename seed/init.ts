import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres-js"
import { seed } from "drizzle-seed"
import * as schema from "../src/lib/schemas"
import { reset } from "drizzle-seed"

async function main() {
  if (!process.env.DATABASE_URL) throw Error("No Database URL")
  const db = drizzle(process.env.DATABASE_URL)
  await reset(db, schema)
  await seed(db, schema, { count: 10 })
}

main()
