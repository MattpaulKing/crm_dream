import type { LayoutServerLoad } from "./$types"
import { activeUsersGroupsGet } from "./app/groups/lib"

export const ssr = true

export const load: LayoutServerLoad = async ({ locals: { user, session } }) => {
  return {
    user,
    groups: await activeUsersGroupsGet(),
    session
  }
}
