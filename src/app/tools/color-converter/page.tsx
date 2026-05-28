import type { Metadata } from "next";
import ColorConverter from "@/components/tools/color-converter";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Color Converter — Free Online HEX, RGB, HSL, HSV Converter",
  description: "Free online color converter. Convert between HEX, RGB, HSL, and HSV formats.",
  keywords: toolSeoContent["color-converter"].keywords,
};

export default function Page() {
  return (
    <>
      <ColorConverter />
      <ToolSeoSection content={toolSeoContent["color-converter"]} />
    </>
  );
}