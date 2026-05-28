export function formatJson(input: string, indent: number = 2): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed, null, indent);
}

export function minifyJson(input: string): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed);
}

export function validateJson(input: string): { valid: boolean; error?: string; line?: number } {
  try {
    JSON.parse(input);
    return { valid: true };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Invalid JSON";
    const lineMatch = message.match(/line (\d+)/);
    return {
      valid: false,
      error: message,
      line: lineMatch ? parseInt(lineMatch[1]) : undefined,
    };
  }
}
