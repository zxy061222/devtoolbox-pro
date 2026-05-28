"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { encode, decode } from "@/lib/tools/base64";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Base64Encoder() {
  const tool = useTool({ toolId: "base64-encoder" });
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    tool.setError(null);
    try {
      if (mode === "encode") {
        tool.setOutput(encode(tool.input));
      } else {
        const { result, error } = decode(tool.input);
        if (error) {
          tool.setError(error);
          tool.setOutput("");
          return;
        }
        tool.setOutput(result);
      }
      tool.trackUsage();
    } catch (e) {
      tool.setError(e instanceof Error ? e.message : "Processing failed");
      tool.setOutput("");
    }
  }, [tool, mode]);

  return (
    <ToolLayout
      title="Base64 Encoder"
      description="Encode text to Base64 or decode Base64 back to text."
      inputPlaceholder={mode === "encode" ? "Enter text to encode..." : "Paste Base64 string to decode..."}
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
        <Tabs value={mode} onValueChange={(v) => setMode(v as "encode" | "decode")}>
          <TabsList>
            <TabsTrigger value="encode">Encode</TabsTrigger>
            <TabsTrigger value="decode">Decode</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    />
  );
}