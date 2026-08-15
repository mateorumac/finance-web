import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import Stripe from "npm:stripe@17";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  // Verify Supabase auth — forward the incoming Authorization header so
  // Supabase Auth can verify it with the project's own key (no JWT re-passing).
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";

  const supabase = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Validate token via a direct request — bypasses supabase-js client internals
  const authRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      Authorization: authHeader,
      apikey: Deno.env.get("SUPABASE_ANON_KEY") ?? "",
    },
  });
  if (!authRes.ok) {
    console.error("auth/v1/user:", authRes.status, await authRes.text(), "url:", supabaseUrl);
    return json({ error: "Unauthorized" }, 401);
  }
  const user: { id: string; email?: string } = await authRes.json();
  if (!user?.id) return json({ error: "Unauthorized" }, 401);

  // Parse request body
  const body = await req.json().catch(() => ({}));
  const cycle = body.cycle as string;
  const lang = (["en", "hr", "de"] as const).includes(body.lang) ? body.lang as "en" | "hr" | "de" : "en";

  const allowedOrigins = ["http://localhost:4321", "https://tryeaseful.com"];
  const baseUrl = allowedOrigins.includes(body.origin) ? body.origin as string : "https://tryeaseful.com";

  if (!cycle || !["monthly", "yearly"].includes(cycle)) {
    return json({ error: "cycle must be 'monthly' or 'yearly'" }, 400);
  }

  // Guard: block if user already has an active subscription
  const { data: activeSub } = await supabase
    .from("subscriptions")
    .select("status")
    .eq("user_id", user.id)
    .in("status", ["active", "trialing"])
    .maybeSingle();

  if (activeSub) {
    return json({ error: "already_subscribed", redirectTo: `/${lang}/billing/manage/` }, 409);
  }

  const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
  const priceId = cycle === "monthly"
    ? Deno.env.get("STRIPE_PRICE_MONTHLY") ?? ""
    : Deno.env.get("STRIPE_PRICE_YEARLY") ?? "";

  if (!stripeSecretKey || !priceId) {
    console.error("Missing STRIPE_SECRET_KEY or STRIPE_PRICE_*");
    return json({ error: "Billing not configured" }, 500);
  }

  const stripe = new Stripe(stripeSecretKey);

  // Reuse existing Stripe customer if one exists for this user
  const { data: anySub } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .not("stripe_customer_id", "is", null)
    .maybeSingle();

  let customerId: string = anySub?.stripe_customer_id ?? "";

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { supabase_user_id: user.id },
    });
    customerId = customer.id;
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${baseUrl}/${lang}/billing/success/?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/${lang}/billing/cancel/`,
    allow_promotion_codes: true,
    // Metadata on the subscription so webhooks can resolve the user
    subscription_data: {
      metadata: { supabase_user_id: user.id },
    },
    // Metadata on the session for checkout.session.completed handler
    metadata: {
      supabase_user_id: user.id,
      billing_interval: cycle === "monthly" ? "month" : "year",
    },
    customer_update: { address: "auto" },
  });

  return json({ url: session.url });
});
