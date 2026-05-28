"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { formatJson, minifyJson, validateJson } from "@/lib/tools/json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function JsonFormatter() {
  const tool = useTool({ toolId: "json-formatter" });
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [indent, setIndent] = useState(2);

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    const validation = validateJson(tool.input);
    if (!validation.valid) {
      tool.setError(validation.error ?? "Invalid JSON");
      tool.setOutput("");
      return;
    }
    tool.setError(null);
    try {
      const result = mode === "format" ? formatJson(tool.input, indent) : minifyJson(tool.input);
      tool.setOutput(result);
      tool.trackUsage();
    } catch (e) {
      tool.setError(e instanceof Error ? e.message : "Processing failed");
      tool.setOutput("");
    }
  }, [tool, mode, indent]);

  return (
    <ToolLayout
      title="JSON Formatter"
      description="Format, validate, and minify JSON with syntax highlighting."
      inputPlaceholder='{"key": "value"}'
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
        <Tabs value={mode} onValueChange={(v) => setMode(v as "format" | "minify")}>
          <TabsList>
            <TabsTrigger value="format">Format</TabsTrigger>
            <TabsTrigger value="minify">Minify</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    />
  );
}