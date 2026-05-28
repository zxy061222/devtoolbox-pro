"use client";

import { type ReactNode } from "react";
import { Copy, Download, Trash2, AlertCircle, Zap, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FREE_LIMIT_PER_TOOL } from "@/lib/constants";

interface ToolLayoutProps {
  title: string;
  description: string;
  inputLabel?: string;
  outputLabel?: string;
  inputPlaceholder?: string;
  inputValue: string;
  onInputChange: (value: string) => void;
  outputValue: string;
  outputRender?: ReactNode;
  error: string | null;
  dailyUsage: number;
  isLimited: boolean;
  onProcess: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onClear: () => void;
  actions?: ReactNode;
}

export function ToolLayout({
  title,
  description,
  inputLabel = "Input",
  outputLabel = "Output",
  inputPlaceholder = "Paste your data here...",
  inputValue,
  onInputChange,
  outputValue,
  outputRender,
  error,
  dailyUsage,
  isLimited,
  onProcess,
  onCopy,
  onDownload,
  onClear,
  actions,
}: ToolLayoutProps) {
  const usagePercent = Math.min((dailyUsage / FREE_LIMIT_PER_TOOL) * 100, 100);

  return (
    <div className="container py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-primary to-cyan-500" />
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          </div>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Usage bar */}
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
              {dailyUsage}/{FREE_LIMIT_PER_TOOL}
            </span>
          </div>
          {isLimited && (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="h-3 w-3" /> Limit reached
            </Badge>
          )}
        </div>
      </div>

      {/* Upgrade banner for nearing limit */}
      {dailyUsage >= FREE_LIMIT_PER_TOOL * 0.6 && !isLimited && (
        <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-cyan-500/5 px-5 py-3 text-sm">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
            <Zap className="h-4 w-4 text-primary" />
          </div>
          <span className="flex-1">
            <span className="font-medium text-foreground">{dailyUsage}</span> of {FREE_LIMIT_PER_TOOL} free uses used.{" "}
            <a href="/pricing" className="text-primary font-semibold hover:underline">
              Upgrade to Pro
            </a>{" "}
            for unlimited access.
          </span>
        </div>
      )}

      {isLimited && (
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

      {/* Actions row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button onClick={onProcess} size="lg" className="gap-2 btn-glow">
            <Sparkles className="h-4 w-4" />
            Process
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <Button variant="outline" size="lg" onClick={onClear} className="gap-2">
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        </div>
        {actions}
      </div>

      {/* Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Input Panel */}
        <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <CardTitle className="text-sm font-semibold text-foreground/80">{inputLabel}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <Textarea
              placeholder={inputPlaceholder}
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              className="min-h-[340px] font-mono text-sm border-0 bg-transparent resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 placeholder:text-muted-foreground/40"
            />
          </CardContent>
        </Card>

        {/* Output Panel */}
        <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
          <CardHeader className="pb-3 bg-muted/30 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground/80">{outputLabel}</CardTitle>
              <div className="flex items-center gap-0.5">
                <Button variant="ghost" size="icon-sm" onClick={onCopy} title="Copy to clipboard">
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={onDownload} title="Download output">
                  <Download className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            {error ? (
              <div className="min-h-[340px] rounded-lg border border-destructive/30 bg-destructive/5 p-4 font-mono text-sm text-destructive whitespace-pre-wrap overflow-auto">
                {error}
              </div>
            ) : outputRender ? (
              <div className="min-h-[340px] rounded-lg bg-muted/30 p-4 font-mono text-sm overflow-auto whitespace-pre-wrap">
                {outputRender}
              </div>
            ) : (
              <div className="min-h-[340px] rounded-lg bg-muted/30 p-4 font-mono text-sm text-muted-foreground/40 overflow-auto whitespace-pre-wrap flex items-center justify-center">
                {outputValue || "Output will appear here..."}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}