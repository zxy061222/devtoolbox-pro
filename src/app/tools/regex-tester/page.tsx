import type { Metadata } from "next";
import RegexTester from "@/components/tools/regex-tester";
import { ToolSeoSection } from "@/components/tools/tool-seo-section";
import { toolSeoContent } from "@/lib/seo-content";

export const metadata: Metadata = {
  title: "Regex Tester — Free Online Regular Expression Tester & Debugger",
  description: "Free online regex tester. Test regular expressions with match highlighting and common patterns.",
  keywords: toolSeoContent["regex-tester"].keywords,
};

export default function Page() {
  return (
    <>
      <RegexTester />
      <ToolSeoSection content={toolSeoContent["regex-tester"]} />
    </>
  );
}