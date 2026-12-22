// All deadline arithmetic is deterministic and in UTC calendar days.
const DAY = 86_400_000;
export const parseDate = (s: string) => new Date(`${s}T00:00:00Z`);
export const toISO = (d: Date) => d.toISOString().slice(0, 10);
export const todayISO = () => toISO(new Date());
export const daysBetween = (from: string, to: string) => Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / DAY);
export const addDays = (s: string, n: number) => toISO(new Date(parseDate(s).getTime() + n * DAY));

/** Adds months, clamping to the last day of the target month (31 Jan + 1 = 28/29 Feb). */
export function addMonths(s: string, n: number) {
  const d = parseDate(s);
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d.getUTCDate(), last));
  return toISO(target);
}

export type Term = { end_date: string | null; auto_renew: boolean; renewal_term_months: number | null; notice_period_days: number; status: string };

export function renewalInfo(c: Term, today = todayISO()) {
  if (!c.end_date || c.status !== "active") return null;
  let end = c.end_date;
  if (c.auto_renew) {
    const term = c.renewal_term_months || 12;
    // Always step from the original date so month-end clamping does not drift.
    for (let i = 1; end < today && i <= 1200; i++) end = addMonths(c.end_date, term * i);
  }
  const noticeBy = addDays(end, -c.notice_period_days);
  return { end, noticeBy, daysToEnd: daysBetween(today, end), daysToNotice: daysBetween(today, noticeBy) };
}

export const ALERT_WINDOWS = [90, 60, 30, 14, 7, 0];
/** The tightest reminder window the notice deadline has entered, or null. */
export function alertWindow(daysToNotice: number) {
  if (daysToNotice < 0) return null;
  return [...ALERT_WINDOWS].reverse().find((w) => daysToNotice <= w) ?? null;
}

export const fmtDate = (s?: string | null) =>
  s ? new Date(s.length === 10 ? `${s}T00:00:00Z` : s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : "—";
export const fmtMoney = (n: number | null | undefined, currency = "USD") => {
  if (n == null) return "—";
  try { return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(n)); }
  catch { return `${currency} ${Number(n).toFixed(2)}`; }
};
