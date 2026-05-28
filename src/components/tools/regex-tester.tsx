"use client";

import { useCallback, useState } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { testRegex, commonPatterns } from "@/lib/tools/regex";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegexTester() {
  const tool = useTool({ toolId: "regex-tester" });
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");

  const process = useCallback(() => {
    if (!pattern || !testString) return;
    const result = testRegex(pattern, flags, testString);
    if (!result.isValid) {
      tool.setError(result.error ?? "Invalid regex");
      tool.setOutput("");
      return;
    }
    tool.setError(null);
    tool.setOutput(result.matches ? JSON.stringify(result.matches, null, 2) : "No matches");
    tool.trackUsage();
  }, [pattern, flags, testString, tool]);

  return (
    <ToolLayout
      title="Regex Tester"
      description="Test regular expressions with match results and common patterns."
      inputValue={tool.input}
      onInputChange={tool.setInput}
      outputValue={tool.output}
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={tool.copyOutput}
      onDownload={tool.downloadOutput}
      onClear={() => { setPattern(""); setFlags("g"); setTestString(""); tool.clear(); }}
      actions={
        <div className="flex flex-wrap gap-1">
          {commonPatterns.map((p) => (
            <Button
              key={p.label}
              variant="outline"
              size="xs"
              onClick={() => { setPattern(p.pattern); setFlags(p.flags); }}
            >
              {p.label}
            </Button>
          ))}
        </div>
      }
      outputRender={null}
    />
  );
}