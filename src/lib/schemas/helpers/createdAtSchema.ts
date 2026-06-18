import * as v from "valibot"

export function createdAtSchema() {
  return v.fallback(v.pipe(v.string(), v.isoTimestamp(), v.transform((d) => new Date(d))), () => new Date())
}
