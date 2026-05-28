import type { Metadata } from "next";
import DiffChecker from "@/components/tools/diff-checker";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Diff Checker — Free Online Text Comparison & Diff Tool",
  description: "Free online diff checker. Compare two texts side by side with unified diff output.",
  keywords: toolSeoContent["diff-checker"].keywords,
};

export default function Page() {
  return (
    <>
      <DiffChecker />
      <ToolSeoSection content={toolSeoContent["diff-checker"]} />
    </>
  );
}