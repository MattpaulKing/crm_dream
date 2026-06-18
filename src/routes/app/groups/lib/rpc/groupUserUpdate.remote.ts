import { form } from "$app/server";
import { db } from "$lib/server/db";
import { groupUsers, groupUsersSchema } from "$src/lib/schemas";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";
import { groupUsersGet } from "./groupUsersGet.remote";

export const groupUserUpdate = form(groupUsersSchema, async (formData) => {
  if (!formData.id) invalid()
  await db
    .update(groupUsers)
    .set(formData)
    .where(eq(groupUsers.id, formData.id))
    .returning()
  groupUsersGet().refresh()
  return { success: true, id: formData.id }
})
