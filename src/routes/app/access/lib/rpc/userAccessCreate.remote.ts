import { form } from "$app/server";
import { db } from "$lib/server/db";
import { usersAccess, usersAccessSchema } from "../schema";

export const userAccessCreate = form(usersAccessSchema, async (formData) => {
  let [userAccess] = await db
    .insert(usersAccess)
    .values(formData)
    .returning()
  return { success: true, id: userAccess.id }
})
