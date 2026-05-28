import type { Metadata } from "next";
import YamlJsonConverter from "@/components/tools/yaml-json-converter";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "YAML/JSON Converter — Free Online YAML to JSON & JSON to YAML",
  description: "Free online YAML to JSON and JSON to YAML converter. Bidirectional conversion in your browser.",
  keywords: toolSeoContent["yaml-json-converter"].keywords,
};

export default function Page() {
  return (
    <>
      <YamlJsonConverter />
      <ToolSeoSection content={toolSeoContent["yaml-json-converter"]} />
    </>
  );
}