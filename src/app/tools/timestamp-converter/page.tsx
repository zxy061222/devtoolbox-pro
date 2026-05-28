import type { Metadata } from "next";
import TimestampConverter from "@/components/tools/timestamp-converter";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Timestamp Converter — Free Online Unix/Epoch Timestamp Converter",
  description:
    "Free online Unix timestamp converter. Convert timestamps to human-readable dates and back. Live current time display.",
  keywords: toolSeoContent["timestamp-converter"].keywords,
};

export default function TimestampConverterPage() {
  return (
    <>
      <TimestampConverter />
      <ToolSeoSection content={toolSeoContent["timestamp-converter"]} />
    </>
  );
}