import type { Metadata } from "next";
import MarkdownPreviewer from "@/components/tools/markdown-previewer";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Markdown Previewer — Free Online Markdown Editor & Live Preview",
  description: "Free online Markdown editor with live preview. Write and preview with real-time rendering.",
  keywords: toolSeoContent["markdown-previewer"].keywords,
};

export default function Page() {
  return (
    <>
      <MarkdownPreviewer />
      <ToolSeoSection content={toolSeoContent["markdown-previewer"]} />
    </>
  );
}