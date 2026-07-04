import * as v from "valibot"
import { form } from "$app/server";
import { db } from "$lib/server/db";
import { eq } from "drizzle-orm";
import { invalid } from "@sveltejs/kit";
import { usersAccess, usersAccessSchema } from "../schema";
import { usersAccessGet } from "./usersAccessGet.remote";

export const usersAccessDelete = form(v.pick(usersAccessSchema, ["id"]), async ({ id }) => {
  if (!id) invalid()
  await db
    .delete(usersAccess)
    .where(eq(usersAccess.id, id))
  usersAccessGet().refresh()
  return { success: true }
})
