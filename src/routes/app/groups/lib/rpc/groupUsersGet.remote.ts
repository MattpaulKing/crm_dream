import { getRequestEvent, query } from "$app/server";
import { db } from "$lib/server/db";
import { groups, groupUsers, users } from "$src/lib/schemas";
import { eq, getTableColumns } from "drizzle-orm";

export const groupUsersGet = query(async () => {
  let { locals: { user } } = getRequestEvent()
  if (!user) return []
  return await db
    .select({
      ...getTableColumns(users),
      role: groupUsers.role,
      groupLabel: groups.label,
      groupUserId: groupUsers.id,
      groupId: groupUsers.groupId
    })
    .from(groupUsers)
    .innerJoin(groups, eq(groupUsers.groupId, groups.id))
    .innerJoin(users, eq(groupUsers.userId, users.id))
  // .where(inArray(groups.id, userGroupIds))
})
