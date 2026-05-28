import type { Metadata } from "next";
import JsonFormatter from "@/components/tools/json-formatter";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "JSON Formatter — Free Online JSON Beautifier & Validator",
  description:
    "Free online JSON formatter, validator, and minifier. Format messy JSON in your browser instantly with syntax highlighting. No data leaves your computer.",
  keywords: toolSeoContent["json-formatter"].keywords,
};

export default function JsonFormatterPage() {
  return (
    <>
      <JsonFormatter />
      <ToolSeoSection content={toolSeoContent["json-formatter"]} />
    </>
  );
}