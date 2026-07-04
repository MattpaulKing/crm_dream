import * as v from "valibot"
import { query } from "$app/server";
import { db } from "$lib/server/db";
import { and, inArray, type SQL } from "drizzle-orm";
import { accessTypes, accessTypesSchema } from "../schema";

const querySchema = v.optional(v.object({
  labels: v.optional(v.array(v.string())),
  accessTypes: v.optional(v.array(accessTypesSchema.entries.accessType)),
  id: v.optional(v.string())
}), {})

export const accessTypesGet = query(querySchema, async (query) => {
  let filters: SQL[] = []
  if (query.accessTypes) {
    filters.push(inArray(accessTypes.accessType, query.accessTypes))
  }
  if (query.labels) {
    filters.push(inArray(accessTypes.label, query.labels))
  }
  return await db
    .select()
    .from(accessTypes)
    .where(and(...filters))
})
