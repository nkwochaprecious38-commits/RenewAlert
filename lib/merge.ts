/** Template merge fields look like {{counterparty_name}}. */
export const mergeFields = (body: string) => [...new Set([...body.matchAll(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi)].map((m) => m[1]))];
export const merge = (body: string, values: Record<string, string>) =>
  body.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (whole, key) => values[key]?.trim() || whole);
