import { createServerSupabase } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FREE_LIMIT_PER_TOOL, TOOLS } from "@/lib/constants";

export default async function DashboardPage() {
  const supabase = await createServerSupabase();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return (
      <div className="container py-20 text-center">
        <p>Please sign in to view your dashboard.</p>
        <Button className="mt-4" render={<Link href="/login">Sign In</Link>} />
      </div>
    );
  }

  const userId = session.user.id;
  const email = session.user.email;

  // Fetch subscription
  const { data: sub } = (await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle()) as any;

  const plan = sub?.plan ?? "free";
  const status = sub?.status ?? "active";

  // Fetch today's usage
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { count: todayTotal } = await supabase
    .from("usage_logs")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", today.toISOString());

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold capitalize">{plan.replace("_", " ")}</span>
              {plan !== "free" && (
                <Badge variant={status === "active" ? "default" : "destructive"}>{status}</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today&apos;s Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">{todayTotal ?? 0}</span>
            <span className="text-muted-foreground text-sm"> tool uses</span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Account</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground truncate">{email}</p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-bold mb-4">Quick Tools</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {TOOLS.slice(0, 10).map((tool) => (
          <Link
            key={tool.id}
            href={`/tools/${tool.slug}`}
            className="rounded-lg border p-3 text-center hover:border-primary/50 transition-colors"
          >
            <p className="text-sm font-medium">{tool.name}</p>
          </Link>
        ))}
      </div>

      {plan === "free" && (
        <div className="mt-8 rounded-lg border bg-muted/50 p-6 text-center">
          <h3 className="text-lg font-bold mb-2">Upgrade to Pro</h3>
          <p className="text-muted-foreground mb-4">
            Get unlimited usage, API access, saved configurations, and more.
          </p>
          <Button render={<Link href="/pricing">View Plans</Link>} />
        </div>
      )}
    </div>
  );
}