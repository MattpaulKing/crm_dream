import { test, expect } from '../playwright/fixtures';
import { referralCreateAndSetStage, workerRoleSet } from '../playwright/helpers';

test('referrals-table', async ({ page }, testInfo) => {
  let workerId = testInfo.parallelIndex
  const { user, group } = await workerRoleSet({ workerId, role: 'manager' })
  let referralNames = ["Referral A", "Referral B", "Referral C", "Referral D"]
  referralNames.forEach(async (referralName) => {
    await referralCreateAndSetStage({ referralName, stage: "received", groupId: group.id, userId: user.id })
  })
  await page.goto("/referrals/status/active")
  expect(page.getByText("Referrals Current Statuses")).toBeVisible()

  referralNames.forEach(async (referralName) => {
    expect(page.getByText(referralName)).toBeVisible()
  })

  await page.getByTestId("table-dropdown").click()
  expect(page.getByText("Export Data")).toBeVisible()
})
