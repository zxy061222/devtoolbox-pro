import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { FREE_LIMIT_PER_TOOL } from "@/lib/constants";

export async function POST(request: Request) {
  const supabase = await createServerSupabase();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return NextResponse.json({ allowed: true, usage: 0, limit: FREE_LIMIT_PER_TOOL });
  }

  let body: { toolId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const toolId = body.toolId;
  if (!toolId) {
    return NextResponse.json({ error: "toolId required" }, { status: 400 });
  }

  const userId = session.user.id;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Check pro status
  const { data: sub, error: subError } = await supabase
    .from("subscriptions")
    .select("plan, status")
    .eq("user_id", userId)
    .maybeSingle();

  // TypeScript workaround: cast to expected shape
  const subscription = sub as { plan: string; status: string } | null;
  const isPro = subscription && subscription.plan !== "free" && subscription.status === "active";

  if (!isPro) {
    const { count, error: countError } = await supabase
      .from("usage_logs")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("tool_id", toolId)
      .gte("created_at", today.toISOString());

    if (typeof count === "number" && count >= FREE_LIMIT_PER_TOOL) {
      return NextResponse.json({
        allowed: false,
        usage: count,
        limit: FREE_LIMIT_PER_TOOL,
      });
    }
  }

  // Record usage (fire-and-forget, don't block on error)
  supabase.from("usage_logs").insert({
    user_id: userId,
    tool_id: toolId,
    is_api_call: false,
  }).then(({ error }) => {
    if (error) console.error("Failed to record usage:", error);
  });

  return NextResponse.json({ allowed: true });
}