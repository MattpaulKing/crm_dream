import { createSession, generateSessionToken, setSessionTokenCookie } from "$src/lib/server/auth";
import { error, redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (e) => {
  if (e.url.hostname !== 'localhost') return

  let userId = e.url.searchParams.get("id")
  if (!userId) error(500)

  const sessionToken = generateSessionToken()
  const session = await createSession(sessionToken, userId, '', '')
  setSessionTokenCookie(e, sessionToken, session.expiresAt)

  const next = e.cookies.get("next") ?? "/"
  redirect(302, next)
}
