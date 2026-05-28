import type { Metadata } from "next";
import UuidGenerator from "@/components/tools/uuid-generator";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "UUID Generator — Free Online UUID v4 & v1 Generator",
  description:
    "Free online UUID generator. Generate v1 and v4 UUIDs in bulk. Copy individual or download all at once.",
  keywords: toolSeoContent["uuid-generator"].keywords,
};

export default function UuidGeneratorPage() {
  return (
    <>
      <UuidGenerator />
      <ToolSeoSection content={toolSeoContent["uuid-generator"]} />
    </>
  );
}