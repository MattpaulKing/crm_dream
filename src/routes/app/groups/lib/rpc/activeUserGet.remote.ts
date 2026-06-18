import { getRequestEvent, query } from "$app/server";
import { db, single } from '$src/lib/server/db';
import { invalid } from "@sveltejs/kit";
import { users } from '../schema';
import { eq } from 'drizzle-orm';

export const activeUserGet = query(async () => {
  let { locals: { user } } = getRequestEvent()
  if (!user) invalid("Not permitted")
  return await db
    .select()
    .from(users)
    .where(eq(users.id, user.id))
    .limit(1)
    .then(single)
})
