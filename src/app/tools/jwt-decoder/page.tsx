import type { Metadata } from "next";
import JwtDecoder from "@/components/tools/jwt-decoder";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "JWT Decoder — Free Online JWT Token Inspector & Debugger",
  description:
    "Free online JWT decoder. Inspect JWT header, payload, and signature. Check token expiration in your browser.",
  keywords: toolSeoContent["jwt-decoder"].keywords,
};

export default function JwtDecoderPage() {
  return (
    <>
      <JwtDecoder />
      <ToolSeoSection content={toolSeoContent["jwt-decoder"]} />
    </>
  );
}