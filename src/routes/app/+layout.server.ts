import type { LayoutServerLoad } from "./$types";
import { activeUsersGroupsGet } from "./groups/lib";
import { activeUserGet } from "./groups/lib/rpc/activeUserGet.remote";

export const load: LayoutServerLoad = async () => {
  return {
    user: await activeUserGet(),
    usersGroups: await activeUsersGroupsGet()
  }
}
