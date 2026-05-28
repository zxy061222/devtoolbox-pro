"use client";

import { useState, useCallback, useEffect } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { timestampToDate, dateToTimestamp, getCurrentTimestamp } from "@/lib/tools/timestamp";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TimestampConverter() {
  const tool = useTool({ toolId: "timestamp-converter" });
  const [mode, setMode] = useState<"ts-to-date" | "date-to-ts">("ts-to-date");
  const [currentTs, setCurrentTs] = useState(getCurrentTimestamp());

  useEffect(() => {
    const id = setInterval(() => setCurrentTs(getCurrentTimestamp()), 1000);
    return () => clearInterval(id);
  }, []);

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    tool.setError(null);
    try {
      if (mode === "ts-to-date") {
        const ts = parseInt(tool.input.trim());
        if (isNaN(ts)) {
          tool.setError("Invalid timestamp. Enter a Unix timestamp (seconds or milliseconds).");
          tool.setOutput("");
          return;
        }
        const result = timestampToDate(ts);
        tool.setOutput(
          `UTC:     ${result.utc}\nLocal:   ${result.local}\nISO:     ${result.iso}\nRelative: ${result.relative}`
        );
      } else {
        const result = dateToTimestamp(tool.input.trim());
        tool.setOutput(`Unix (seconds): ${result.unix}\nUnix (ms):      ${result.unixMs}\nISO:            ${result.iso}`);
      }
      tool.trackUsage();
    } catch (e) {
      tool.setError(e instanceof Error ? e.message : "Invalid date/time format");
      tool.setOutput("");
    }
  }, [tool, mode]);

  const now = getCurrentTimestamp();

  return (
    <ToolLayout
      title="Timestamp Converter"
      description="Convert Unix timestamps to human-readable dates and back."
      inputPlaceholder={
        mode === "ts-to-date"
          ? "Enter Unix timestamp (e.g. 1700000000)..."
          : "Enter date/time (e.g. 2024-01-01T00:00:00Z)..."
      }
      inputValue={tool.input}
      onInputChange={tool.setInput}
      outputValue={tool.output}
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={tool.copyOutput}
      onDownload={tool.downloadOutput}
      onClear={tool.clear}
      actions={
        <>
          <Tabs value={mode} onValueChange={(v) => setMode(v as "ts-to-date" | "date-to-ts")}>
            <TabsList>
              <TabsTrigger value="ts-to-date">TS to Date</TabsTrigger>
              <TabsTrigger value="date-to-ts">Date to TS</TabsTrigger>
            </TabsList>
          </Tabs>
        </>
      }
      outputRender={
        tool.output ? undefined : (
          <div className="p-4 space-y-2">
            <p className="text-xs text-muted-foreground mb-2">Current time:</p>
            <div className="grid grid-cols-1 gap-1 text-xs font-mono">
              <span>Unix: <code className="text-foreground">{now.unix}</code></span>
              <span>UTC: <code className="text-foreground">{now.utc}</code></span>
              <span className="text-muted-foreground">Local: {now.local}</span>
            </div>
          </div>
        )
      }
    />
  );
}