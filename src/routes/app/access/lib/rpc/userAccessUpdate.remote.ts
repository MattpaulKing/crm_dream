import { form } from "$app/server";
import { db } from "$lib/server/db";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";
import { usersAccess, usersAccessSchema } from "../schema";

export const userAccessUpdate = form(usersAccessSchema, async (formData) => {
  if (!formData.id) invalid()
  await db
    .update(usersAccess)
    .set(formData)
    .where(eq(usersAccess.id, formData.id))
    .returning()
  return { success: true, id: formData.id }
})
