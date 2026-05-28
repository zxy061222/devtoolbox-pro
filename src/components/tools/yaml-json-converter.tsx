"use client";

import { useCallback, useState } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { yamlToJson, jsonToYaml } from "@/lib/tools/yaml";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function YamlJsonConverter() {
  const tool = useTool({ toolId: "yaml-json-converter" });
  const [mode, setMode] = useState<"yaml2json" | "json2yaml">("yaml2json");

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    tool.setError(null);
    const { result, error } = mode === "yaml2json" ? yamlToJson(tool.input) : jsonToYaml(tool.input);
    if (error) { tool.setError(error); tool.setOutput(""); return; }
    tool.setOutput(result);
    tool.trackUsage();
  }, [tool, mode]);

  return (
    <ToolLayout
      title="YAML/JSON Converter"
      description="Convert between YAML and JSON bidirectionally."
      inputPlaceholder={mode === "yaml2json" ? "Paste YAML here..." : "Paste JSON here..."}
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
        <Tabs value={mode} onValueChange={(v) => setMode(v as "yaml2json" | "json2yaml")}>
          <TabsList>
            <TabsTrigger value="yaml2json">YAML to JSON</TabsTrigger>
            <TabsTrigger value="json2yaml">JSON to YAML</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    />
  );
}