import { query } from "$app/server";
import { db } from "$lib/server/db";
import { users } from "$src/lib/schemas";

export const usersGet = query(async () => {
  return await db
    .select()
    .from(users)
})
