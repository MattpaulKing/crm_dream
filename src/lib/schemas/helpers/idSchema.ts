import * as v from "valibot"

export function idSchema() {
  return v.fallback(v.pipe(v.string(), v.uuid()), () => crypto.randomUUID())
}
