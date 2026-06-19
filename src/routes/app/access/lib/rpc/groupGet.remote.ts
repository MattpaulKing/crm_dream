import * as v from "valibot"
import { query } from "$app/server";
import { db } from "$lib/server/db";
import { groups, groupsSchema } from "$src/lib/schemas";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";

export const groupGet = query(v.pick(groupsSchema, ['id']), async ({ id }) => {
  if (!id) error(404, "Id not found")
  const [group] = await db
    .select()
    .from(groups)
    .where(eq(groups.id, id))
    .limit(1)
  return group
})
