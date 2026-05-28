export const APP_NAME = "DevToolbox Pro";
export const APP_DESCRIPTION =
  "Free online developer tools. Format JSON, encode Base64, decode JWT, and more. No data leaves your browser.";
export const FREE_LIMIT_PER_TOOL = 50;
export const PRO_MONTHLY_PRICE = 5;
export const PRO_YEARLY_PRICE = 50;
export const API_RATE_LIMIT = 1000;

export const TOOLS = [
  {
    id: "json-formatter",
    name: "JSON Formatter",
    description: "Format, validate, and minify JSON with syntax highlighting.",
    icon: "Braces",
    slug: "json-formatter",
  },
  {
    id: "base64-encoder",
    name: "Base64 Encoder",
    description: "Encode and decode Base64 strings and files instantly.",
    icon: "Binary",
    slug: "base64-encoder",
  },
  {
    id: "jwt-decoder",
    name: "JWT Decoder",
    description: "Decode and inspect JWT header, payload, and signature.",
    icon: "Key",
    slug: "jwt-decoder",
  },
  {
    id: "timestamp-converter",
    name: "Timestamp Converter",
    description: "Convert Unix timestamps to human-readable dates and back.",
    icon: "Clock",
    slug: "timestamp-converter",
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    description: "Generate UUIDs v1 and v4 in bulk.",
    icon: "Hash",
    slug: "uuid-generator",
  },
  {
    id: "yaml-json-converter",
    name: "YAML/JSON Converter",
    description: "Convert between YAML and JSON bidirectionally.",
    icon: "ArrowLeftRight",
    slug: "yaml-json-converter",
  },
  {
    id: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions with match highlighting and groups.",
    icon: "Code2",
    slug: "regex-tester",
  },
  {
    id: "diff-checker",
    name: "Diff Checker",
    description: "Compare text side by side with unified or split diff view.",
    icon: "GitCompare",
    slug: "diff-checker",
  },
  {
    id: "color-converter",
    name: "Color Converter",
    description: "Convert between HEX, RGB, HSL, and HSV color formats.",
    icon: "Palette",
    slug: "color-converter",
  },
  {
    id: "markdown-previewer",
    name: "Markdown Previewer",
    description: "Write and preview Markdown with live rendering.",
    icon: "FileText",
    slug: "markdown-previewer",
  },
] as const;

export type ToolId = (typeof TOOLS)[number]["id"];
