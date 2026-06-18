import * as v from "valibot"
import { form } from "$app/server";
import { db } from "$lib/server/db";
import { groupUsers, groupUsersSchema } from "$src/lib/schemas";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";
import { groupUsersGet } from "./groupUsersGet.remote";

export const groupUserDelete = form(v.pick(groupUsersSchema, ["id"]), async ({ id }) => {
  if (!id) invalid()
  await db
    .delete(groupUsers)
    .where(eq(groupUsers.id, id))
  groupUsersGet().refresh()
  return { success: true }
})
