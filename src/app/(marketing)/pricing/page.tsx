import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FREE_LIMIT_PER_TOOL, PRO_MONTHLY_PRICE, PRO_YEARLY_PRICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing. Start free, upgrade when you need more power.",
};

const freeFeatures = [
  "All 10 developer tools",
  `${FREE_LIMIT_PER_TOOL} uses per tool per day`,
  "Web-based access",
  "Basic support",
];

const proFeatures = [
  "Unlimited tool usage",
  "API access (1,000 calls/day)",
  "Save tool configurations",
  "Usage history & analytics",
  "Priority support",
  "No ads",
];

export default function PricingPage() {
  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2">Simple, Transparent Pricing</h1>
        <p className="text-muted-foreground text-lg">
          Start free. Upgrade when you need more power.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Free */}
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>For casual developers</CardDescription>
            <div className="mt-2">
              <span className="text-3xl font-bold">$0</span>
              <span className="text-muted-foreground">/forever</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Button className="w-full" variant="outline" render={<Link href="/signup">Get Started</Link>} />
          </CardContent>
        </Card>

        {/* Pro */}
        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle>Pro</CardTitle>
              <Badge>Popular</Badge>
            </div>
            <CardDescription>For power users and teams</CardDescription>
            <div className="mt-2">
              <span className="text-3xl font-bold">${PRO_MONTHLY_PRICE}</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              or ${PRO_YEARLY_PRICE}/year (save ${PRO_MONTHLY_PRICE * 12 - PRO_YEARLY_PRICE})
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <form action="/api/stripe/checkout" method="POST">
              <Button className="w-full" type="submit">Upgrade to Pro</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}