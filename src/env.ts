import { defineEnvVars } from "@sveltejs/kit/hooks"

export const variables = defineEnvVars({
  DATABASE_URL: {},
  AD_ID: {},
  AD_KEY: {},
  REDIRECT_URI: {},
  TENANT_ID: {}
})
