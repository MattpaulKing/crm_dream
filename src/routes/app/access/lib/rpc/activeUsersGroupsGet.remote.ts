import { getRequestEvent, query } from "$app/server";
import { db } from "$src/lib/server/db";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";
import { accessTypes, usersAccess } from "../schema";

export const activeUsersGroupsGet = query(async () => {
  const { locals: { user } } = getRequestEvent()
  if (!user) invalid("Not permitted")
  return await db
    .select()
    .from(accessTypes)
    .leftJoin(usersAccess, eq(accessTypes.id, usersAccess.accessTypeId))
    .where(eq(usersAccess.userId, user.id))
    .then(res => res.map(row => ({ ...row.access_types })).filter(group => !!group))
})
