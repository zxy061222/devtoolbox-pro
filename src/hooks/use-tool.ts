"use client";

import { useState, useCallback } from "react";

interface UseToolOptions {
  toolId: string;
  autoProcess?: boolean;
}

export function useTool({ toolId }: UseToolOptions) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dailyUsage, setDailyUsage] = useState(0);
  const [isLimited, setIsLimited] = useState(false);

  const trackUsage = useCallback(async () => {
    try {
      const res = await fetch("/api/usage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId }),
      });
      if (res.ok) {
        const data = await res.json();
        setDailyUsage(data.usage ?? 0);
        setIsLimited(!data.allowed);
      }
    } catch {
      // Non-blocking: usage tracking failure shouldn't break the tool
    }
  }, [toolId]);

  const copyOutput = useCallback(async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
    }
  }, [output]);

  const downloadOutput = useCallback(
    (filename?: string) => {
      if (output) {
        const blob = new Blob([output], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename ?? `${toolId}-output.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
    },
    [output, toolId]
  );

  const clear = useCallback(() => {
    setInput("");
    setOutput("");
    setError(null);
  }, []);

  return {
    input,
    setInput,
    output,
    setOutput,
    error,
    setError,
    dailyUsage,
    isLimited,
    trackUsage,
    copyOutput,
    downloadOutput,
    clear,
  };
}
