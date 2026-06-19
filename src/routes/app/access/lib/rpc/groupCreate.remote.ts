import { form, getRequestEvent } from "$app/server";
import { db } from "$lib/server/db";
import { groups, groupsSchema, groupUsers } from "$src/lib/schemas";
import { error, invalid } from "@sveltejs/kit";
import { isGroupActionPermitted } from "../permissions/permissions";
import { activeUsersGroupsGet } from "./activeUsersGroupsGet.remote";
import { groupUsersGet } from "./groupUsersGet.remote";

export const groupCreate = form(groupsSchema, async (formData) => {
  let { locals: { user } } = getRequestEvent()
  if (!user) invalid("No user found")
  if (!isGroupActionPermitted({ user, groupId: formData.id, action: "groupCreate" })) error(403, "Lack permissions")
  const defaultCreationRole = "manager"
  let [group] = await db
    .insert(groups)
    .values(formData)
    .returning()
  await db
    .insert(groupUsers)
    .values({
      userId: user.id,
      groupId: group.id,
      role: defaultCreationRole
    })
  activeUsersGroupsGet().refresh()
  groupUsersGet().refresh()
  return {
    success: true,
    id: group.id,
    data: {
      ...group,
      role: defaultCreationRole
    }
  }
})
