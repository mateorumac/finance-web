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

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";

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
  const user: { id: string } = await authRes.json();
  if (!user?.id) return json({ error: "Unauthorized" }, 401);

  const supabase = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Resolve Stripe customer from the subscriptions table
  const { data: sub } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id, status")
    .eq("user_id", user.id)
    .not("stripe_customer_id", "is", null)
    .maybeSingle();

  if (!sub?.stripe_customer_id) {
    return json({ error: "no_subscription" }, 404);
  }

  const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
  if (!stripeSecretKey) return json({ error: "Billing not configured" }, 500);

  const stripe = new Stripe(stripeSecretKey);

  const body = await req.json().catch(() => ({}));
  const lang = (["en", "hr", "de"] as const).includes(body.lang) ? body.lang as string : "en";

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: sub.stripe_customer_id,
    return_url: `https://tryeaseful.com/${lang}/billing/manage/`,
  });

  // Track last portal visit
  await supabase
    .from("subscriptions")
    .update({
      portal_last_used_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  return json({ url: portalSession.url });
});
