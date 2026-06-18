import { desc } from "drizzle-orm"
import { db } from "./db"
import { PRIVATE_AD_ID, PRIVATE_AD_KEY, PRIVATE_TENANT_ID } from "$env/static/private"
import { sessions } from "../schemas"

export async function refreshMsToken() {
  let [session] = await db
    .select()
    .from(sessions)
    .orderBy(desc(sessions.expiresAt))
    .limit(1)
  if (!session) return null

  const req = await fetch(`https://login.microsoftonline.com/${PRIVATE_TENANT_ID}/oauth2/v2.0/token`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      'client_id': PRIVATE_AD_ID,
      'client_secret': PRIVATE_AD_KEY,
      'grant_type': "refresh_token",
      'refresh_token': session.refreshToken
    })
  }).then(async resp => await resp.json())

  // let [sessionUpdated] = await db
  //   .update(sessions)
  //   .set({ ...session, providerToken: req.access_token, refreshToken: req.refresh_token })
  //   .returning()

  return req.access_token as string

}
