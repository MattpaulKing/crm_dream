import { form } from "$app/server";
import { db } from "$lib/server/db";
import { groups, groupsSchema } from "$src/lib/schemas";
import { invalid } from "@sveltejs/kit";
import { eq } from "drizzle-orm";

export const groupUpdate = form(groupsSchema, async (formData) => {
  if (!formData.id) invalid('Id not found.')
  await db
    .update(groups)
    .set(formData)
    .where(eq(groups.id, formData.id))
  return { success: true, id: formData.id }
})
