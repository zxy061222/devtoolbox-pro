"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { generateUuids } from "@/lib/tools/uuid";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function UuidGenerator() {
  const tool = useTool({ toolId: "uuid-generator" });
  const [version, setVersion] = useState<"v1" | "v4">("v4");
  const [count, setCount] = useState(1);

  const process = useCallback(() => {
    tool.setError(null);
    const uuids = generateUuids(count, version);
    tool.setOutput(uuids.join("\n"));
    tool.trackUsage();
  }, [tool, count, version]);

  return (
    <ToolLayout
      title="UUID Generator"
      description="Generate UUIDs v1 and v4 in bulk."
      inputLabel="Settings"
      inputValue=""
      onInputChange={() => {}}
      outputValue={tool.output}
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={tool.copyOutput}
      onDownload={tool.downloadOutput}
      onClear={tool.clear}
      outputRender={
        tool.output ? (
          <div className="space-y-1">
            {tool.output.split("\n").map((uuid, i) => (
              <div key={i} className="font-mono text-xs hover:bg-muted/50 rounded px-1 py-0.5 flex items-center justify-between group">
                <code>{uuid}</code>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="opacity-0 group-hover:opacity-100"
                  onClick={() => navigator.clipboard.writeText(uuid)}
                >
                  Copy
                </Button>
              </div>
            ))}
          </div>
        ) : undefined
      }
      actions={
        <div className="flex items-center gap-4">
          <Tabs value={version} onValueChange={(v) => setVersion(v as "v1" | "v4")}>
            <TabsList>
              <TabsTrigger value="v4">v4 (Random)</TabsTrigger>
              <TabsTrigger value="v1">v1 (Time-based)</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Count: {count}</span>
            <input
              type="range"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="w-24"
            />
          </div>
        </div>
      }
    />
  );
}