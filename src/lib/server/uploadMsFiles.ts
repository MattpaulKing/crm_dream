import type { Client } from "@microsoft/microsoft-graph-client";
import type { DriveItem } from "./microsoft";
import { error } from "@sveltejs/kit";

export default async function(
  files: File[],
  client: Client | null,
  pathOpts: {
    by: "site",
    spSite: string,
    folder: string
  } | {
    by: "drive",
    driveId: string
    itemId: string,
  }
): Promise<DriveItem[]> {
  if (client === null) return []
  const uploadedItems = []
  let baseApiURL = "https://graph.microsoft.com/v1.0/"
  for (let i = 0; i < files.length; ++i) {
    let path: string;
    if (pathOpts.by === "site") {
      path = `${baseApiURL}/sites/${pathOpts.spSite}/drive/root:${pathOpts.folder}/${files[i].name}:/content`
    } else if (pathOpts.by === "drive") {
      path = `${baseApiURL}/drives/${pathOpts.driveId}/items/${pathOpts.itemId}:/${files[i].name}:/content`
    } else {
      error(500)
    }
    try {
      const res: DriveItem = await client
        .api(path)
        .put(Buffer.from(await files[i].arrayBuffer()))
      uploadedItems.push(res)
    } catch (err) {
      console.log(err)
      return error(500)
    }
  }
  return uploadedItems
}
