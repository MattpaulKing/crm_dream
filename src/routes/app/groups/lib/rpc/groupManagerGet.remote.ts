import * as v from 'valibot';
import { query } from '$app/server';
import { db } from '$lib/server/db';
import { groupsSchema, groupUsers, users } from "$src/lib/schemas";
import { and, eq } from 'drizzle-orm';
import { error } from '@sveltejs/kit';

export const groupManagerGet = query(v.pick(groupsSchema, ['id']), async ({ id }) => {
  if (!id) error(404, "Id not found.")
  return await db
    .select()
    .from(groupUsers)
    .leftJoin(users, eq(users.id, groupUsers.userId))
    .where(and(eq(groupUsers.groupId, id), eq(groupUsers.role, 'manager')));
});
