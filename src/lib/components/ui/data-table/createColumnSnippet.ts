import type { Row } from "@tanstack/table-core";
import { createRawSnippet } from "svelte";
import { renderSnippet } from "./render-helpers";

export function createColumnSnippet<T extends Record<string, unknown>, P extends keyof T>({ key, row, renderFn = (d) => d[key] }: { row: Row<T>, key: P, renderFn?: (d: { [K in P]: T[P] | undefined; }) => unknown }) {
  const snippet = createRawSnippet<[{ [K in P]: T[P] | undefined }]>(
    (getRowValue) => {
      const row = getRowValue();
      // let value = row[key] ?? ''
      return {
        render: () =>
          `<div class="capitalize">${renderFn(row)}</div>`
      };
    }
  );
  return renderSnippet(snippet, {
    [key]: row.original[key]
  });
}
