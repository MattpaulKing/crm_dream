//TODO: delete

// import { getContext, setContext } from "svelte";
// import type { groups, User } from "../schema";
// type Group = typeof groups.$inferSelect
//
// class Global {
//   user = $state<User>()!
//   usersGroups = $state<Group[]>([])
//   constructor({ user, usersGroups }: { user: User, usersGroups: Group[] }) {
//     this.user = user
//     this.usersGroups = usersGroups
//   }
// }
// const KEY = Symbol()
// export function setGlobal({ user, usersGroups }: Global) {
//   return setContext(KEY, new Global({ user, usersGroups }))
// }
// export function getGlobal() {
//   return getContext<Global>(KEY)
// }
