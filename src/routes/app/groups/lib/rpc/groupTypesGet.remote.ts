import { query } from "$app/server";
import { db } from "$lib/server/db";
import { groups } from "$src/lib/schemas";

export const groupTypesGet = query(async () => {
  return await db
    .selectDistinct({ groupType: groups.groupType })
    .from(groups)
    .orderBy(groups.groupType)
})
