import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { addMonths, alertWindow, renewalInfo } from "../lib/dates.ts";
import { csvCell } from "../lib/csv.ts";
import { safePath } from "../lib/safe.ts";
import { planForAmount, verifyStripeSignature } from "../lib/stripe.ts";
import { merge, mergeFields } from "../lib/merge.ts";

test("month arithmetic clamps", () => {
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(addMonths("2028-01-31", 1), "2028-02-29");
});
test("auto-renewal rolls forward without drift", () => {
  const r = renewalInfo({ end_date: "2026-01-31", auto_renew: true, renewal_term_months: 1, notice_period_days: 10, status: "active" }, "2026-03-15")!;
  assert.equal(r.end, "2026-03-31");
  assert.equal(r.noticeBy, "2026-03-21");
  assert.equal(r.daysToNotice, 6);
});
test("inactive contracts have no deadline", () => {
  assert.equal(renewalInfo({ end_date: "2027-01-01", auto_renew: false, renewal_term_months: null, notice_period_days: 0, status: "terminated" }), null);
});
test("alert windows", () => {
  assert.deepEqual([120, 90, 31, 8, 0, -1].map(alertWindow), [null, 90, 60, 14, 0, null]);
});
test("redirect targets stay on site", () => {
  for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", ""]) assert.equal(safePath(bad), "/app");
  assert.equal(safePath("/invite/abc-1"), "/invite/abc-1");
});
test("csv formula injection is neutralised", () => assert.equal(csvCell('=1+"a"'), `"'=1+""a"""`));
test("stripe signature", () => {
  const now = 1_800_000_000_000, t = now / 1000, body = "{}";
  const v1 = createHmac("sha256", "s").update(`${t}.${body}`).digest("hex");
  assert.ok(verifyStripeSignature(body, `t=${t},v1=${v1}`, "s", now));
  assert.ok(!verifyStripeSignature(body + " ", `t=${t},v1=${v1}`, "s", now));
  assert.ok(!verifyStripeSignature(body, `t=${t},v1=${v1}`, "s", now + 600_000));
  assert.equal(planForAmount(5700, "usd"), "growth");
  assert.equal(planForAmount(100, "usd"), null);
});
test("template merge", () => {
  assert.deepEqual(mergeFields("{{a}} {{ b }} {{a}}"), ["a", "b"]);
  assert.equal(merge("{{a}} {{b}}", { a: "x" }), "x {{b}}");
});
