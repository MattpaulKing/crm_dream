import { dev } from "$app/env";
import type { validateSessionToken } from "$src/lib/server/auth";

const actionPermissions = {
  "groupCreate": ['admin'],
  "groupUpdate": ['admin', 'manager'],
  "groupDelete": ['admin', 'manager'],
  "groupUserCreate": ['manager', 'admin'],
  "groupUserUpdate": ['manager', 'admin'],
  "groupUserDelete": ['manager', 'admin']
}

export function isGroupActionPermitted({ user, groupId, action }: { user: Awaited<ReturnType<typeof validateSessionToken>>['user'], groupId?: string; action: keyof typeof actionPermissions }) {
  if (!user) return false
  if (action === "groupCreate") {
    return user.groups.some(({ role }) => actionPermissions[action].includes(role)) || dev
  }
  let userGroups = user.groups.filter(({ id }) => id === groupId)
  return userGroups.some(({ role }) => actionPermissions[action].includes(role))
}
