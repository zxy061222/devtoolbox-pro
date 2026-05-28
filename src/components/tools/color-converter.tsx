"use client";

import { useCallback, useState } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { convertColor } from "@/lib/tools/color";

export default function ColorConverter() {
  const tool = useTool({ toolId: "color-converter" });
  const [swatch, setSwatch] = useState<string | null>(null);

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    const { result, error } = convertColor(tool.input.trim());
    if (error) { tool.setError(error); tool.setOutput(""); setSwatch(null); return; }
    if (result) {
      tool.setError(null);
      tool.setOutput(`HEX: ${result.hex}\nRGB: ${result.rgb}\nHSL: ${result.hsl}\nHSV: ${result.hsv}`);
      setSwatch(result.hex);
      tool.trackUsage();
    }
  }, [tool]);

  return (
    <ToolLayout
      title="Color Converter"
      description="Convert between HEX, RGB, HSL, and HSV color formats."
      inputPlaceholder="Enter color (e.g. #ff6600, rgb(255,102,0), hsl(24,100%,50%))"
      inputValue={tool.input}
      onInputChange={tool.setInput}
      outputValue={tool.output}
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={tool.copyOutput}
      onDownload={tool.downloadOutput}
      onClear={() => { tool.clear(); setSwatch(null); }}
      outputRender={
        swatch ? (
          <div className="space-y-2">
            <div className="w-full h-16 rounded-md border" style={{ backgroundColor: swatch }} />
            <div className="font-mono text-xs">{tool.output}</div>
          </div>
        ) : undefined
      }
    />
  );
}