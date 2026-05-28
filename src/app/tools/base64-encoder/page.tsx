import type { Metadata } from "next";
import Base64Encoder from "@/components/tools/base64-encoder";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Base64 Encoder — Free Online Base64 Encode & Decode",
  description:
    "Free online Base64 encoder and decoder. Convert text to Base64 or decode Base64 to plain text instantly in your browser.",
  keywords: toolSeoContent["base64-encoder"].keywords,
};

export default function Base64EncoderPage() {
  return (
    <>
      <Base64Encoder />
      <ToolSeoSection content={toolSeoContent["base64-encoder"]} />
    </>
  );
}