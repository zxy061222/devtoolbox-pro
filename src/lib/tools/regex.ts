export interface RegexResult {
  matches: RegExpMatchArray | null;
  isValid: boolean;
  error?: string;
}

export function testRegex(pattern: string, flags: string, testString: string): RegexResult {
  try {
    const regex = new RegExp(pattern, flags);
    const matches = testString.match(regex);
    return { matches, isValid: true };
  } catch (e) {
    return { matches: null, isValid: false, error: e instanceof Error ? e.message : "Invalid regex" };
  }
}

export const commonPatterns: { label: string; pattern: string; flags: string }[] = [
  { label: "Email", pattern: "^[\\w.-]+@[\\w.-]+\\.\\w{2,}$", flags: "" },
  { label: "URL", pattern: "^https?://[\\w./-]+$", flags: "" },
  { label: "IPv4", pattern: "^(\\d{1,3}\\.){3}\\d{1,3}$", flags: "" },
  { label: "Phone (US)", pattern: "^\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}$", flags: "" },
];