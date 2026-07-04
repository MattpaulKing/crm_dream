import * as v from "valibot"
import { query } from "$app/server";
import { db } from "$lib/server/db";
import { and, eq, getTableColumns, inArray } from "drizzle-orm";
import { accessTypes, users, usersAccess } from "../schema";

const querySchema = v.optional(v.object({
  userIds: v.optional(v.array(v.pipe(v.string(), v.uuid()))),
  accessTypeIds: v.optional(v.array(v.pipe(v.string(), v.uuid()))),
}), {})


export const usersAccessGet = query(querySchema, async (filters) => {
  return await db.query.users.findMany({
    with: {
      usersAccess: {
        with: {
          accessTypes: {
          }
        },
        where: filters.accessTypeIds ? inArray(usersAccess.accessTypeId, filters.accessTypeIds) : undefined
      }
    },
    where: filters.userIds ? inArray(users.id, filters.userIds) : undefined
  })
})

export const usersAccessGetFlat = query(querySchema, async (queryFilters) => {
  let filters = []
  let { id: userId, ...usersTablesColumns } = getTableColumns(users)
  let { id: usersAccessId, ...usersAccessTableColumns } = getTableColumns(usersAccess)
  let { id: accessTypesId, ...accessTypesTableColumns } = getTableColumns(accessTypes)

  if (queryFilters.userIds) {
    filters.push(inArray(usersAccess.userId, queryFilters.userIds))
  }

  if (queryFilters.accessTypeIds) {
    filters.push(inArray(usersAccess.accessTypeId, queryFilters.accessTypeIds))
  }
  return await db
    .select({
      ...usersTablesColumns,
      ...usersAccessTableColumns,
      ...accessTypesTableColumns
    })
    .from(usersAccess)
    .leftJoin(users, eq(users.id, usersAccess.userId))
    .leftJoin(accessTypes, eq(accessTypes.id, usersAccess.accessTypeId))
    .where(and(...filters))
})
