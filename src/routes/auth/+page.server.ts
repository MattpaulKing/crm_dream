import { entraId } from "$lib/server/microsoft";
import { redirect, type Actions } from "@sveltejs/kit"
import { generateCodeVerifier, generateState } from "arctic";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url }) => {
  return {
    next: url.searchParams.get("next") ?? "/"
  }
}
export const actions = {
  login: async (event) => {
    const state = generateState();
    const codeVerifier = generateCodeVerifier();
    const scopes = ["openid", "profile", "email", "offline_access"];
    const url = entraId.createAuthorizationURL(state, codeVerifier, scopes);
    const next = Object.fromEntries(await event.request.formData())?.next as string

    event.cookies.set("entraId_oauth_state", state, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 10,
      sameSite: "lax"
    });
    event.cookies.set("entraId_oauth_code_verifier", codeVerifier, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 10,
      sameSite: "lax"
    });
    event.cookies.set("next", next, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 10,
      sameSite: "lax"
    })
    return redirect(302, url.toString())
  }
} satisfies Actions
