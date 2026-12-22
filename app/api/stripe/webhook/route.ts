import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "@/lib/env";
import { planForAmount, verifyStripeSignature } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !service) return new Response("Billing webhook is not configured", { status: 503 });
  const payload = await request.text();
  if (!verifyStripeSignature(payload, request.headers.get("stripe-signature"), secret))
    return new Response("Invalid signature", { status: 400 });

  const event = JSON.parse(payload);
  const o = event.data.object;
  const db = createClient(SUPABASE_URL, service, { auth: { persistSession: false } });
  let error: { message: string } | null = null;

  if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && o.payment_status === "paid") {
    const plan = planForAmount(o.amount_total, o.currency);
    if (plan && /^[0-9a-f-]{36}$/i.test(o.client_reference_id ?? "")) {
      ({ error } = await db.from("ra_organizations").update({
        plan, subscription_status: "active", stripe_customer_id: o.customer, stripe_subscription_id: o.subscription,
      }).eq("id", o.client_reference_id));
    }
  } else if (event.type === "customer.subscription.deleted") {
    ({ error } = await db.from("ra_organizations").update({ plan: "free", subscription_status: "canceled" })
      .eq("stripe_subscription_id", o.id));
  } else if (event.type === "customer.subscription.updated") {
    ({ error } = await db.from("ra_organizations").update({ subscription_status: o.status }).eq("stripe_subscription_id", o.id));
  }
  // A non-2xx response makes Stripe retry.
  return error ? new Response("Database error", { status: 500 }) : Response.json({ received: true });
}
