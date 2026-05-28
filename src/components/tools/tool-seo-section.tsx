import { ChevronDown } from "lucide-react";
import type { ToolSeoContent } from "@/lib/seo-content";

export function ToolSeoSection({ content }: { content: ToolSeoContent }) {
  return (
    <section className="border-t bg-muted/20">
      <div className="container py-16 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* What Is */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold mb-4">{content.whatIs.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{content.whatIs.body}</p>
            </div>

            {/* How to Use */}
            <div>
              <h2 className="text-xl font-bold mb-4">How to Use</h2>
              <ol className="space-y-3">
                {content.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="pt-0.5" dangerouslySetInnerHTML={{ __html: step }} />
                  </li>
                ))}
              </ol>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {content.faq.map((item, i) => (
                  <details key={i} className="group rounded-lg border bg-card">
                    <summary className="flex items-center justify-between cursor-pointer px-4 py-3 text-sm font-medium select-none">
                      {item.question}
                      <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-4 pb-3 text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar — Key Features */}
          <div className="space-y-6">
            <div className="rounded-xl border bg-card p-5 space-y-3 sticky top-20">
              <h3 className="font-bold text-sm">Why use {content.whatIs.title.split(" ").slice(2).join(" ")}?</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  Free & No Sign-up Required
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  Processes Locally in Browser
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  Instant Results, No Server Delay
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  No Data Uploaded or Stored
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  Works Offline
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}