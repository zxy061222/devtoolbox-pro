import type { Metadata } from "next";
import Link from "next/link";
import { Braces, Binary, Key, Clock, Hash, ArrowLeftRight, Code2, GitCompare, Palette, FileText, ArrowRight } from "lucide-react";
import { TOOLS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "All Developer Tools",
  description: "Browse all 10 free online developer tools. JSON formatter, Base64 encoder, JWT decoder, and more.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Braces, Binary, Key, Clock, Hash, ArrowLeftRight, Code2, GitCompare, Palette, FileText,
};

export default function ToolsPage() {
  return (
    <div className="container py-12">
      {/* Header */}
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">
          <span className="gradient-text">Developer</span> Tools
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          10 free online tools. No installs. No uploads. Everything runs in your browser.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {TOOLS.map((tool) => {
          const Icon = iconMap[tool.icon] || ArrowRight;
          return (
            <Link
              key={tool.id}
              href={`/tools/${tool.slug}`}
              className="group relative rounded-xl border border-border/50 bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-cyan-500/10 text-primary group-hover:from-primary group-hover:to-cyan-500 group-hover:text-primary-foreground transition-all duration-300 shrink-0 shadow-sm group-hover:shadow-md group-hover:shadow-primary/20">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold group-hover:text-primary transition-colors text-sm">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {tool.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-300 shrink-0 mt-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}