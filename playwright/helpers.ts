import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from '../src/lib/schemas/index';
import { eq } from "drizzle-orm";

export function initDB() {
  if (!process.env.DATABASE_URL) throw Error("No database url set.")
  const client = postgres(process.env.DATABASE_URL);
  return drizzle(client, { schema });
}

export function workerEmailGet({ id }: { id: number }) {
  return `name-${id}@test.com`
}

export async function workerRoleSet({ workerId, role }: { workerId: number, role: string }) {
  let db = initDB()
  let [user] = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, workerEmailGet({ id: workerId })))

  let [group] = await db
    .select()
    .from(schema.groups)
    .limit(1)

  await db
    .insert(schema.groupUsers)
    .values({ userId: user.id, groupId: group.id, role })
  return { user, group }
}

export async function referralCreateAndSetStage({ userId, groupId, referralName, stage }:
  { userId: string, groupId: string, referralName: string, stage: typeof schema.referralStages.$inferSelect.stage }) {
  let db = initDB()
  let [referral] = await db
    .insert(schema.referrals)
    .values({ name: referralName, createdById: userId, groupId: groupId })
    .returning()
  let [referralStage] = await db
    .insert(schema.referralStages)
    .values({ referralId: referral.id, createdById: userId, stage, active: true })
    .returning()
  return { referral, referralStage }
}

export async function referralGroupSet({ siteLabel = "Site Test" }: { siteLabel?: string }) {
  let db = initDB()
  let [group] = await db
    .insert(schema.groups)
    .values({ id: crypto.randomUUID(), label: siteLabel, groupType: "housing-supportive" })
    .returning()
  return group
}

export async function workerAccountGetOrSet({ workerId }: { workerId: number }) {
  let email = workerEmailGet({ id: workerId })
  let db = initDB()
  let account: typeof schema.users.$inferSelect
  [account] = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email))
  if (!account) {
    [account] = await db
      .insert(schema.users)
      .values({ firstName: 'Tester', lastName: String(workerId), email })
      .returning()
  }
  return account
}
