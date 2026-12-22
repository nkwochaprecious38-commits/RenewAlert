// Limits here mirror ra_limit() in the database, which is what enforces them.
export type PlanId = "free" | "starter" | "growth" | "business";

export const PLANS = [
  { id: "starter", name: "Starter", price: 47, contracts: 50, ai: 50, seats: 3,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    blurb: "For small teams that need every renewal date in one place.",
    features: ["Repository, renewal alerts and calendar export", "Requests, drafting and approvals", "E-signature links", "Reports and CSV export"] },
  { id: "growth", name: "Growth", price: 57, contracts: 250, ai: 250, seats: 10,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH,
    blurb: "For growing companies managing contracts across departments.",
    features: ["Every workspace feature", "Five times the contracts and AI actions of Starter", "Room for several departments"] },
  { id: "business", name: "Business", price: 97, contracts: 2000, ai: 1000, seats: 50,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS,
    blurb: "For organisations with a large contract portfolio.",
    features: ["Every workspace feature", "For large portfolios and teams", "Highest AI allowance"] },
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
