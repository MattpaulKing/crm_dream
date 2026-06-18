import * as v from "valibot"
export function createdByIdSchema() {
  return v.optional(v.pipe(v.string(), v.uuid()))
}
