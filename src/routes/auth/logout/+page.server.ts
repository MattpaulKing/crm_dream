import * as auth from '$lib/server/auth';
import { redirect } from "@sveltejs/kit"
import type { PageServerLoad } from "./$types"

export const load: PageServerLoad = async (e) => {
  await auth.logout(e)
  redirect(302, "/auth")
}
