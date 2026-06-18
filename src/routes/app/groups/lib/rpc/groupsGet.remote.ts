import * as v from "valibot"
import { query } from "$app/server";
import { db } from "$lib/server/db";
import { groups, groupsSchema } from "$src/lib/schemas";
import { and, inArray, type SQL } from "drizzle-orm";

const querySchema = v.optional(v.object({
  label: v.optional(v.array(v.string())),
  groupType: v.optional(v.array(groupsSchema.entries.groupType))
}), {})

export const groupsGet = query(querySchema, async (query) => {
  let filters: SQL[] = []
  if (query.groupType) {
    filters.push(inArray(groups.groupType, query.groupType))
  }
  if (query.label) {
    filters.push(inArray(groups.label, query.label))
  }
  return await db
    .select()
    .from(groups)
    .where(and(...filters))
})
