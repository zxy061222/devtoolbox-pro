import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe/server";

export async function POST() {
  const supabase = await createServerSupabase();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_APP_URL!));
  }

  const userId = session.user.id;
  const email = session.user.email!;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

  // Get or create Stripe customer
  const { data: existingSub } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .maybeSingle();

  let customerId: string;

  if (existingSub) {
    customerId = (existingSub as any).stripe_customer_id;
  } else {
    const customer = await stripe.customers.create({ email, metadata: { userId } });
    customerId = customer.id;
    await supabase.from("subscriptions").insert({
      user_id: userId,
      stripe_customer_id: customerId,
      plan: "free",
      status: "active",
    });
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
        quantity: 1,
      },
    ],
    success_url: `${appUrl}/dashboard?upgrade=success`,
    cancel_url: `${appUrl}/pricing`,
    metadata: { userId },
  });

  return NextResponse.redirect(checkoutSession.url!);
}