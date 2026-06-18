import { Client } from "@microsoft/microsoft-graph-client"
import { getRequestEvent } from "$app/server"
import { refreshMsToken } from "./refreshMsToken"
import { dev } from "$app/env"

export type MsClient = Client

export default async function(): Promise<MsClient | null> {
  let e = getRequestEvent()
  if (e.url.hostname === "localhost" && !dev) return null
  let providerToken = await refreshMsToken()
  if (!providerToken) {
    throw Error("Oops, user not found.")
  }
  return Client.initWithMiddleware({ authProvider: { getAccessToken: async () => providerToken } })
}
