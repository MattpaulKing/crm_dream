import { form } from "$app/server";
import { db } from "$lib/server/db";
import { groupUsers, groupUsersSchema } from "$src/lib/schemas";
import { groupUsersGet } from "./groupUsersGet.remote";

export const groupUserCreate = form(groupUsersSchema, async (formData) => {
  let [groupUser] = await db
    .insert(groupUsers)
    .values(formData)
    .returning()
  groupUsersGet().refresh()
  return { success: true, id: groupUser.id }
})
