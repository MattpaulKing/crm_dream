import * as v from "valibot"
import { query } from "$app/server";
import { groupUsers, groupUsersSchema } from "$src/lib/schemas";
import { db } from "$lib/server/db";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";

export const groupUserGet = query(v.pick(groupUsersSchema, ["id"]), async ({ id }) => {
  if (!id) invalid()
  const [groupUser] = await db
    .select()
    .from(groupUsers)
    .where(eq(groupUsers.id, id))
  return groupUser
})
