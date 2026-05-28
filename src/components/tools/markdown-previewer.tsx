"use client";

import { useCallback, useState } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { useTool } from "@/hooks/use-tool";
import { renderMarkdown } from "@/lib/tools/markdown";
import DOMPurify from "dompurify";

export default function MarkdownPreviewer() {
  const tool = useTool({ toolId: "markdown-previewer" });
  const [html, setHtml] = useState("");

  const process = useCallback(() => {
    if (!tool.input.trim()) return;
    const { html: raw, error } = renderMarkdown(tool.input);
    if (error) { tool.setError(error); setHtml(""); return; }
    tool.setError(null);
    setHtml(DOMPurify.sanitize(raw));
    tool.trackUsage();
  }, [tool]);

  return (
    <ToolLayout
      title="Markdown Previewer"
      description="Write and preview Markdown with live rendering."
      inputPlaceholder="# Heading\n\n**Bold** and *italic* text..."
      inputValue={tool.input}
      onInputChange={tool.setInput}
      outputValue=""
      outputLabel="Preview"
      error={tool.error}
      dailyUsage={tool.dailyUsage}
      isLimited={tool.isLimited}
      onProcess={process}
      onCopy={() => navigator.clipboard.writeText(html)}
      onDownload={() => {
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "preview.html"; a.click();
        URL.revokeObjectURL(url);
      }}
      onClear={() => { tool.clear(); setHtml(""); }}
      outputRender={html ? (
        <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
      ) : undefined}
    />
  );
}