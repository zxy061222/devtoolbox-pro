import Link from "next/link";
import {
  ArrowRight, Braces, Binary, Key, Clock, Hash,
  ArrowLeftRight, Code2, GitCompare, Palette, FileText,
  Zap, Shield, Globe, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TOOLS, APP_NAME } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Braces, Binary, Key, Clock, Hash, ArrowLeftRight, Code2, GitCompare, Palette, FileText,
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="container relative py-24 text-center">
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            10 free developer tools. No sign-up required.
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-4xl mx-auto leading-[1.1]">
            Developer Tools{" "}
            <span className="gradient-text">You&apos;ll Actually Use</span>{" "}
            Every Day
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Format JSON, encode Base64, decode JWT, and more. Everything runs
            locally in your browser. No uploads, no logs, no BS.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" className="btn-glow pulse-glow text-base px-8 h-12" render={
              <Link href="/tools">Explore All Tools <ArrowRight className="ml-2 h-4 w-4" /></Link>
            } />
            <Button size="lg" variant="outline" className="text-base px-8 h-12" render={
              <Link href="/signup">Create Free Account</Link>
            } />
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            No credit card required. Free tier includes 50 uses/tool/day.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y bg-muted/30">
        <div className="container py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Shield, title: "Privacy First", desc: "All data stays in your browser" },
              { icon: Zap, title: "Instant Results", desc: "No server round-trips, pure speed" },
              { icon: Globe, title: "10 Essential Tools", desc: "JSON, JWT, Base64 & more" },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-2">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-semibold text-sm">{item.title}</span>
                <span className="text-xs text-muted-foreground">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="container py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">All Developer Tools</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Pick a tool, paste your data, get instant results. No configuration needed.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {TOOLS.map((tool) => {
            const Icon = iconMap[tool.icon] || ArrowRight;
            return (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="tool-card card-lift group rounded-xl border bg-card p-4 flex items-center gap-3"
              >
                <div className="tool-icon p-2 rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {tool.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y bg-muted/20">
        <div className="container py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-2">How It Works</h2>
          <p className="text-muted-foreground mb-12">Three steps. That&apos;s it.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Pick a Tool", desc: "Browse 10 carefully crafted developer utilities." },
              { step: "2", title: "Paste Your Data", desc: "Everything runs locally. Zero uploads to any server." },
              { step: "3", title: "Get Instant Results", desc: "Beautifully formatted output with syntax highlighting." },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="relative mx-auto mb-6 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {item.step !== "3" && (
                  <div className="hidden md:block absolute top-7 -right-4 w-8 h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="container py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Simple Pricing</h2>
        <p className="text-muted-foreground mb-10">Start free. Upgrade when you need more.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          <div className="rounded-xl border bg-card p-6 text-left">
            <h3 className="font-bold text-lg">Free</h3>
            <p className="text-3xl font-extrabold mt-2">$0<span className="text-base font-normal text-muted-foreground">/forever</span></p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>&#8226; All 10 developer tools</li>
              <li>&#8226; 50 uses per tool per day</li>
              <li>&#8226; Web-based access</li>
            </ul>
            <Button className="w-full mt-5" variant="outline" render={<Link href="/signup">Get Started</Link>} />
          </div>
          <div className="rounded-xl border-2 border-primary bg-card p-6 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
            <h3 className="font-bold text-lg">Pro</h3>
            <p className="text-3xl font-extrabold mt-2">$5<span className="text-base font-normal text-muted-foreground">/month</span></p>
            <p className="text-xs text-muted-foreground">or $50/year (save 17%)</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>&#8226; Unlimited tool usage</li>
              <li>&#8226; API access (1,000 calls/day)</li>
              <li>&#8226; Save configurations</li>
              <li>&#8226; Priority support</li>
            </ul>
            <Button className="w-full mt-5 btn-glow" render={<Link href="/pricing">Upgrade to Pro</Link>} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t bg-muted/20">
        <div className="container py-16 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to speed up your workflow?</h2>
          <p className="text-muted-foreground mb-6">Join developers who use {APP_NAME} every day.</p>
          <Button size="lg" className="btn-glow text-base px-8 h-12" render={
            <Link href="/signup">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Link>
          } />
        </div>
      </section>
    </div>
  );
}