import { test, expect } from '../playwright/fixtures';
import { referralCreateAndSetStage, workerRoleSet } from '../playwright/helpers';
import { referralStageMap } from "../src/routes/referrals/lib/utils/referralStageMap"


test('referralCreate', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  await workerRoleSet({ workerId, role: 'pma' })
  await workerRoleSet({ workerId, role: 'manager' })
  await page.goto("/referrals/create")
  await page.locator('input[name="name"]').click();
  let referralName = `Test Referral A`
  await page.locator('input[name="name"]').fill(referralName);
  await page.getByRole('combobox').selectOption({ index: 1 });
  await page.locator('textarea[name="description"]').click();
  await page.locator('textarea[name="description"]').fill('Some description');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForLoadState("networkidle")
  expect(
    page.getByTestId("referral-new-link")
      .filter({ hasText: referralName })
  ).toBeVisible({ timeout: 10000 })
});

test('referralNextStage', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  let { user, group } = await workerRoleSet({ workerId, role: 'manager' })
  let referralName = `Test Referral B`
  let stage = "received" as const
  let nextStage = referralStageMap({ stage, dir: "next" })
  let { referral, referralStage } = await referralCreateAndSetStage({
    referralName, userId: user.id, groupId: group.id, stage
  })
  await page.goto("/referrals")
  await page.waitForLoadState("networkidle")
  expect(page.getByText(referralName)).toBeVisible()
  await page.getByTestId("referral-card")
    .filter({ hasText: referralName })
    .getByTestId("next-stage")
    .click()
  await page.waitForLoadState("networkidle")
  expect(
    page.getByTestId("referral-card")
      .filter({ hasText: referralName })
  ).toBeVisible()
});


test('referralPreviousStage', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  let { user, group } = await workerRoleSet({ workerId, role: 'manager' })
  let referralName = `Test Referral C`
  let stage = "meet and greet" as const
  let previousStage = referralStageMap({ stage, dir: "previous" })
  let { referral, referralStage } = await referralCreateAndSetStage({
    referralName, userId: user.id, groupId: group.id, stage
  })
  await page.goto("/referrals")
  await page.waitForLoadState("networkidle")
  expect(page.getByText(referralName)).toBeVisible()
  await page.getByTestId("referral-card")
    .filter({ hasText: referralName })
    .getByTestId("next-stage")
    .click()
  await page.waitForLoadState("networkidle")
  expect(
    page.getByTestId("referral-card")
      .filter({ hasText: referralName })
  ).toBeVisible()
});

test('referralUnfitCreate', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  let { user, group } = await workerRoleSet({ workerId, role: 'manager' })
  let referralName = `Test Referral D`
  let { referral, referralStage } = await referralCreateAndSetStage({
    referralName, userId: user.id, groupId: group.id, stage: "received"
  })
  await page.goto("/referrals")
  await page.waitForLoadState("networkidle")
  await page.getByTestId("referral-card")
    .filter({ hasText: referralName })
    .getByTestId("unfit")
    .click()
  expect(page.getByText("Create Referral Unfit")).toBeVisible()

  await page.locator('select[name="unfitReasoning"]').selectOption({ index: 1 });
  await page.locator('textarea[name="unfitNeeds"]').fill("Some specific needs")
  await page.locator('textarea[name="supportsNecessary"]').fill("Some supports needed")

  const btn = page.getByRole('button', { name: 'Submit' })
  await btn.scrollIntoViewIfNeeded()
  await btn.click();
  await page.waitForLoadState("networkidle")

  expect(
    page.getByTestId("referral-card")
      .filter({ hasText: referralName })
  ).toBeHidden()
})

test('referralPaperworkSubmit', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  let { user, group } = await workerRoleSet({ workerId, role: 'manager' })
  let referralName = `Test Referral E`
  let { referral, referralStage } = await referralCreateAndSetStage({
    referralName, userId: user.id, groupId: group.id, stage: "paperwork"
  })
  await page.goto("/referrals")
  await page.waitForLoadState("networkidle")

  await page.getByTestId("referral-card")
    .filter({ hasText: referralName })
    .getByRole("button", { name: "Move In Form" })
    .click()

  await page.locator('input[name="n:unitNumber"]').fill('222')
  await page.locator('input[name="moveInDate"]').fill(new Date().toISOString().split("T")[0])

  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForLoadState("networkidle")

  expect(
    page.getByTestId("referral-card")
      .filter({ hasText: referralName })
  ).toBeHidden()
})
