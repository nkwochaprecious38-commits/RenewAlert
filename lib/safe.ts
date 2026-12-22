/** Only same-site paths may be used as redirect targets. */
export function safePath(value: unknown, fallback = "/app"): string {
  const v = String(value ?? "");
  return /^\/(?![\/\\])[\w\-./?=&%]*$/.test(v) ? v : fallback;
}
