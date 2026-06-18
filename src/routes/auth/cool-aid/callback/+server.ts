import { createSession, generateSessionToken, setSessionTokenCookie } from "$lib/server/auth";
import { db } from "$lib/server/db";
import { entraId } from "$lib/server/microsoft";
import { users, type User } from "$src/lib/schemas";
import { error, type RequestEvent } from "@sveltejs/kit";
import { eq } from "drizzle-orm";


async function getUserOrInsert(entraIdUser: { email: string, given_name: string, family_name: string }) {
  let user: User;
  [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, entraIdUser.email))
    .limit(1)

  if (!user) {
    [user] = await db.insert(users).values({
      email: entraIdUser.email,
      firstName: entraIdUser.given_name,
      lastName: entraIdUser.family_name
    }).returning()
  }
  return user
}


export async function GET(event: RequestEvent): Promise<Response> {
  const code = event.url.searchParams.get("code");
  const state = event.url.searchParams.get("state");
  const storedState = event.cookies.get("entraId_oauth_state") ?? null;
  const codeVerifier = event.cookies.get("entraId_oauth_code_verifier") ?? null
  const next = event.cookies.get("next") ?? "/"

  if (code === null || state === null || storedState === null || null || codeVerifier === null) {
    return new Response(null, {
      status: 400
    });
  }
  if (state !== storedState) {
    error(400)
  }


  try {
    const tokens = await entraId.validateAuthorizationCode(code, codeVerifier);
    const accessToken = tokens.accessToken();
    const accessTokenExpiresAt = tokens.accessTokenExpiresAt();
    const refreshToken = tokens.refreshToken();

    const response = await fetch("https://graph.microsoft.com/oidc/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });
    const userEntraIdData = await response.json();
    const user = await getUserOrInsert(userEntraIdData)

    const sessionToken = generateSessionToken();
    const session = await createSession(sessionToken, user.id, accessToken, refreshToken);

    setSessionTokenCookie(event, sessionToken, session.expiresAt);

    return new Response(null, {
      status: 302,
      headers: {
        Location: next
      }
    })

  } catch (e) {
    console.log(e)
    error(400)
  }
}
