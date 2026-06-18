
export function single<T extends Record<string, unknown>>(res: T[]) {
  return res[0]
}
