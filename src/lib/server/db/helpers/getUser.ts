import { getRequestEvent } from "$app/server"
import { error } from "@sveltejs/kit"

export function getUser() {
  let { locals: { user } } = getRequestEvent()
  if (!user?.id) return error(422, "User not found")
  return user
}
