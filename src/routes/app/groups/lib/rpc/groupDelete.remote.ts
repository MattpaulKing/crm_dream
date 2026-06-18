import * as v from "valibot"
import { form } from "$app/server";
import { groups, groupsSchema, groupUsers } from "$src/lib/schemas";
import { error, invalid } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import { eq } from "drizzle-orm";

export const groupDelete = form(v.pick(groupsSchema, ["id"]), async ({ id }) => {
  if (!id) invalid("Id not found")
  try {
    await db.transaction(async tx => {
      await tx
        .delete(groupUsers)
        .where(eq(groupUsers.groupId, id))
      await tx
        .delete(groups)
        .where(eq(groups.id, id))
    })
  } catch (e) {
    console.log(e)
    error(500, "Something went wrong")
  }
  return { success: true }
})
