import { AD_ID, AD_KEY, REDIRECT_URI, TENANT_ID } from "$app/env/private";
import { MicrosoftEntraId } from "arctic";

export const entraId = new MicrosoftEntraId(TENANT_ID, AD_ID, AD_KEY, REDIRECT_URI)

export type DriveItem = {
  '@odata.context': string;
  '@microsoft.graph.downloadUrl': string;
  createdDateTime: string;
  eTag: string;
  id: string;
  lastModifiedDateTime: string;
  name: string;
  webUrl: string;
  cTag: string;
  size: number;
  createdBy: {
    application: {
      id: string;
      displayName: string;
    },
    user: {
      email: string;
      id: string,
      displayName: string;
    }
  },
  lastModifiedBy: {
    application: {
      id: string;
      displayName: string;
    },
    user: {
      email: string;
      id: string;
      displayName: string;
    }
  },
  parentReference: {
    driveType: string;
    driveId: string;
    id: string;
    name: string;
    path: string;
    siteId: string;
  },
  file: {
    mimeType: string;
    hashes: { quickXorHash: string }
  },
  fileSystemInfo: {
    createdDateTime: string;
    lastModifiedDateTime: string;
  },
  image: object,
  photo: object,
  shared: { scope: string }
}
