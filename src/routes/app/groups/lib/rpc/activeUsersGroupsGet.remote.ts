import { getRequestEvent, query } from "$app/server";
import { db } from "$src/lib/server/db";
import { eq } from "drizzle-orm";
import { groups, groupUsers } from "../schema";
import { invalid } from "@sveltejs/kit";

export const activeUsersGroupsGet = query(async () => {
  const { locals: { user } } = getRequestEvent()
  if (!user) invalid("Not permitted")
  return await db
    .select()
    .from(groups)
    .leftJoin(groupUsers, eq(groups.id, groupUsers.id))
    .where(eq(groupUsers.userId, user.id))
    .then(res => res.map(row => ({ ...row.groups })).filter(group => !!group))
})
