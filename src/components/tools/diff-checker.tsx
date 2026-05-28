"use client";

import { useCallback, useState } from "react";
import { useTool } from "@/hooks/use-tool";
import { computeDiff } from "@/lib/tools/diff";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowRight, Trash2, Copy, AlertCircle, Zap, Plus, Minus } from "lucide-react";
import { FREE_LIMIT_PER_TOOL } from "@/lib/constants";

export default function DiffChecker() {
  const tool = useTool({ toolId: "diff-checker" });
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  const process = useCallback(() => {
    if (!left && !right) return;
    const parts = computeDiff(left, right);
    const output = parts
      .map((p) => {
        if (p.added) return p.value.split("\n").filter((l) => l).map((l) => `+ ${l}`).join("\n");
        if (p.removed) return p.value.split("\n").filter((l) => l).map((l) => `- ${l}`).join("\n");
        return p.value.split("\n").filter((l) => l).map((l) => `  ${l}`).join("\n");
      })
      .join("\n");
    tool.setOutput(output);
    tool.trackUsage();
  }, [left, right, tool]);

  const usagePercent = Math.min((tool.dailyUsage / FREE_LIMIT_PER_TOOL) * 100, 100);

  return (
    <div className="container py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-primary to-cyan-500" />
            <h1 className="text-2xl font-bold tracking-tight">Diff Checker</h1>
          </div>
          <p className="text-muted-foreground text-sm">Compare two texts and see the differences highlighted.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  usagePercent >= 80
                    ? "bg-destructive"
                    : usagePercent >= 60
                      ? "bg-amber-500"
                      : "bg-gradient-to-r from-primary to-cyan-500"
                }`}
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground font-mono tabular-nums w-16 text-right">
              {tool.dailyUsage}/{FREE_LIMIT_PER_TOOL}
            </span>
          </div>
          {tool.isLimited && (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="h-3 w-3" /> Limit reached
            </Badge>
          )}
        </div>
      </div>

      {/* Upgrade banner */}
      {tool.dailyUsage >= FREE_LIMIT_PER_TOOL * 0.6 && !tool.isLimited && (
        <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-cyan-500/5 px-5 py-3 text-sm">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
            <Zap className="h-4 w-4 text-primary" />
          </div>
          <span className="flex-1">
            <span className="font-medium text-foreground">{tool.dailyUsage}</span> of {FREE_LIMIT_PER_TOOL} free uses used.{" "}
            <a href="/pricing" className="text-primary font-semibold hover:underline">
              Upgrade to Pro
            </a>{" "}
            for unlimited access.
          </span>
        </div>
      )}

      {tool.isLimited && (
        <div className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-3 text-sm">
          <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
          <span className="flex-1">
            Daily limit reached.{" "}
            <a href="/pricing" className="text-primary font-semibold hover:underline">
              Upgrade to Pro
            </a>{" "}
            for unlimited usage, API access, and more.
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button onClick={process} size="lg" className="gap-2 btn-glow">
          <Sparkles className="h-4 w-4" />
          Compare
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => {
            setLeft("");
            setRight("");
            tool.clear();
          }}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </Button>
      </div>

      {/* Input panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <CardTitle className="text-sm font-semibold text-foreground/80">Original</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <Textarea
              placeholder="Paste original text..."
              value={left}
              onChange={(e) => setLeft(e.target.value)}
              className="min-h-[340px] font-mono text-sm border-0 bg-transparent resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-muted-foreground/40"
            />
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <CardTitle className="text-sm font-semibold text-foreground/80">Modified</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <Textarea
              placeholder="Paste modified text..."
              value={right}
              onChange={(e) => setRight(e.target.value)}
              className="min-h-[340px] font-mono text-sm border-0 bg-transparent resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-muted-foreground/40"
            />
          </CardContent>
        </Card>
      </div>

      {/* Output */}
      {tool.error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 font-mono text-sm text-destructive">
          {tool.error}
        </div>
      )}

      {tool.output && (
        <Card className="overflow-hidden border-border/50 shadow-sm">
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CardTitle className="text-sm font-semibold text-foreground/80">Diff Result</CardTitle>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/30" />
                    <Plus className="h-3 w-3 text-emerald-500" /> Added
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-red-500/20 border border-red-500/30" />
                    <Minus className="h-3 w-3 text-red-500" /> Removed
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="icon-sm" onClick={tool.copyOutput} title="Copy diff">
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <pre className="min-h-[200px] max-h-[500px] overflow-auto font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {tool.output.split("\n").map((line, i) => {
                const isAdded = line.startsWith("+ ");
                const isRemoved = line.startsWith("- ");
                return (
                  <div
                    key={i}
                    className={`px-3 py-0.5 ${
                      isAdded
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-l-2 border-emerald-500/50"
                        : isRemoved
                          ? "bg-red-500/10 text-red-700 dark:text-red-400 border-l-2 border-red-500/50"
                          : "text-muted-foreground"
                    }`}
                  >
                    {line}
                  </div>
                );
              })}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}