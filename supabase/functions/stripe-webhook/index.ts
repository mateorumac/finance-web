import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import Stripe from "npm:stripe@17";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, stripe-signature",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

type SupabaseClient = ReturnType<typeof createClient>;

// Upsert a subscription row. Uses select-then-update/insert to avoid
// relying on a unique constraint, making it safe on retries.
async function upsertSubscription(
  supabase: SupabaseClient,
  userId: string,
  data: Record<string, unknown>
) {
  const { data: existing } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing?.id) {
    const { error } = await supabase
      .from("subscriptions")
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq("id", existing.id);
    if (error) console.error("subscriptions update error:", error);
  } else {
    const { error } = await supabase
      .from("subscriptions")
      .insert({ user_id: userId, ...data, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    if (error) console.error("subscriptions insert error:", error);
  }
}

// Resolve the Supabase user_id for a given Stripe customer/subscription ID.
// Prefers metadata set during checkout; falls back to querying the table.
async function resolveUserId(
  supabase: SupabaseClient,
  metadata: Stripe.Metadata | null,
  fallbackCustomerId?: string,
  fallbackSubscriptionId?: string
): Promise<string | null> {
  if (metadata?.supabase_user_id) return metadata.supabase_user_id;

  if (fallbackSubscriptionId) {
    const { data } = await supabase
      .from("subscriptions")
      .select("user_id")
      .eq("stripe_subscription_id", fallbackSubscriptionId)
      .maybeSingle();
    if (data?.user_id) return data.user_id;
  }

  if (fallbackCustomerId) {
    const { data } = await supabase
      .from("subscriptions")
      .select("user_id")
      .eq("stripe_customer_id", fallbackCustomerId)
      .maybeSingle();
    if (data?.user_id) return data.user_id;
  }

  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") ?? "");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";

  const signature = req.headers.get("stripe-signature");
  if (!signature) return json({ error: "Missing stripe-signature" }, 400);

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return json({ error: "Invalid signature" }, 400);
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );

  try {
    switch (event.type) {
      // ── Checkout completed: user paid, subscription is now live ───────────────
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode !== "subscription" || !session.subscription) break;

        const userId = await resolveUserId(supabase, session.metadata, session.customer as string);
        if (!userId) {
          console.error("checkout.session.completed: cannot resolve user_id", session.id);
          break;
        }

        // Expand the subscription so we have full price/interval data
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string,
          { expand: ["items.data.price"] }
        );
        const item = subscription.items.data[0];

        await upsertSubscription(supabase, userId, {
          stripe_customer_id: session.customer as string,
          stripe_subscription_id: subscription.id,
          stripe_price_id: item.price.id,
          stripe_product_id: item.price.product as string,
          checkout_session_id: session.id,
          status: subscription.status,
          billing_interval: item.price.recurring?.interval ?? "month",
          currency: subscription.currency,
          amount: item.price.unit_amount ?? 0,
          cancel_at_period_end: subscription.cancel_at_period_end,
          current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
          canceled_at: subscription.canceled_at
            ? new Date(subscription.canceled_at * 1000).toISOString()
            : null,
        });

        await supabase
          .from("profiles")
          .update({ plan: "pro", updated_at: new Date().toISOString() })
          .eq("id", userId);

        break;
      }

      // ── Subscription created / updated ────────────────────────────────────────
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const item = subscription.items.data[0];

        const userId = await resolveUserId(
          supabase,
          subscription.metadata,
          subscription.customer as string,
          subscription.id
        );
        if (!userId) {
          console.error(`${event.type}: cannot resolve user_id`, subscription.id);
          break;
        }

        await upsertSubscription(supabase, userId, {
          stripe_customer_id: subscription.customer as string,
          stripe_subscription_id: subscription.id,
          stripe_price_id: item.price.id,
          stripe_product_id: item.price.product as string,
          status: subscription.status,
          billing_interval: item.price.recurring?.interval ?? "month",
          currency: subscription.currency,
          amount: item.price.unit_amount ?? 0,
          cancel_at_period_end: subscription.cancel_at_period_end,
          current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
          current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
          canceled_at: subscription.canceled_at
            ? new Date(subscription.canceled_at * 1000).toISOString()
            : null,
        });

        const isActive = ["active", "trialing"].includes(subscription.status);
        await supabase
          .from("profiles")
          .update({ plan: isActive ? "pro" : "free", updated_at: new Date().toISOString() })
          .eq("id", userId);

        break;
      }

      // ── Subscription deleted (cancelled and expired) ──────────────────────────
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;

        const userId = await resolveUserId(
          supabase,
          subscription.metadata,
          subscription.customer as string,
          subscription.id
        );
        if (!userId) {
          console.error("customer.subscription.deleted: cannot resolve user_id", subscription.id);
          break;
        }

        await upsertSubscription(supabase, userId, {
          status: "canceled",
          cancel_at_period_end: false,
          canceled_at: new Date().toISOString(),
        });

        await supabase
          .from("profiles")
          .update({ plan: "free", updated_at: new Date().toISOString() })
          .eq("id", userId);

        break;
      }

      // ── Invoice paid: renew period dates, confirm active status ───────────────
      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        if (!invoice.subscription) break;

        const { data: sub } = await supabase
          .from("subscriptions")
          .select("id, user_id")
          .eq("stripe_subscription_id", invoice.subscription as string)
          .maybeSingle();

        if (!sub) break;

        const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);

        await supabase
          .from("subscriptions")
          .update({
            status: "active",
            current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            cancel_at_period_end: subscription.cancel_at_period_end,
            updated_at: new Date().toISOString(),
          })
          .eq("id", sub.id);

        await supabase
          .from("profiles")
          .update({ plan: "pro", updated_at: new Date().toISOString() })
          .eq("id", sub.user_id);

        break;
      }

      // ── Invoice payment failed: mark past_due ─────────────────────────────────
      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        if (!invoice.subscription) break;

        const { data: sub } = await supabase
          .from("subscriptions")
          .select("id")
          .eq("stripe_subscription_id", invoice.subscription as string)
          .maybeSingle();

        if (!sub) break;

        await supabase
          .from("subscriptions")
          .update({ status: "past_due", updated_at: new Date().toISOString() })
          .eq("id", sub.id);

        break;
      }

      default:
        // Unhandled events are fine – return 200 so Stripe doesn't retry
        console.log(`Unhandled webhook event: ${event.type}`);
    }
  } catch (err) {
    console.error("Error processing webhook event:", err);
    return json({ error: "Internal error" }, 500);
  }

  return json({ received: true });
});
