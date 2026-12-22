// Limits here mirror ra_limit() in the database, which is what enforces them.
export type PlanId = "free" | "starter" | "growth" | "business";

export const PLANS = [
  { id: "starter", name: "Starter", price: 47, contracts: 50, ai: 50, seats: 3,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    blurb: "For small teams that need every renewal date in one place.",
    features: ["Contract repository and file storage", "Renewal and notice-date alerts", "Calendar export", "Templates and drafting", "E-signature links"] },
  { id: "growth", name: "Growth", price: 57, contracts: 250, ai: 250, seats: 10,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
    blurb: "For growing companies managing contracts across departments.",
    features: ["Everything in Starter", "Intake requests and assignments", "Approval workflows", "Portfolio reports and CSV export", "Larger AI allowance"] },
  { id: "business", name: "Business", price: 97, contracts: 2000, ai: 1000, seats: 50,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS,
    blurb: "For organisations with a large contract portfolio.",
    features: ["Everything in Growth", "Up to 50 team members", "Up to 2,000 contracts", "Highest AI allowance"] },
] as const;

export const LIMITS: Record<PlanId, { contracts: number; ai: number; seats: number }> = {
  free: { contracts: 3, ai: 5, seats: 2 },
  starter: PLANS[0], growth: PLANS[1], business: PLANS[2],
};

export function checkoutUrl(link: string, orgId: string, email: string) {
  const url = new URL(link);
  url.searchParams.set("client_reference_id", orgId);
  url.searchParams.set("prefilled_email", email);
  return url.toString();
}
