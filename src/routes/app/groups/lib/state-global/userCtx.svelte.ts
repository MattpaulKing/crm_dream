import type { SessionValidationResult } from "$src/lib/server/auth";
import { getContext, setContext } from "svelte";

const KEY = "USER_CTX"

export function setUser(user: () => SessionValidationResult['user']) {
  return setContext(KEY, user())
}
export function getUser() {
  return getContext<NonNullable<SessionValidationResult['user']>>(KEY)
}
