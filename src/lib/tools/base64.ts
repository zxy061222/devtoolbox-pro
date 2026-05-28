export function encode(input: string): string {
  return btoa(unescape(encodeURIComponent(input)));
}

export function decode(input: string): { result: string; error?: string } {
  try {
    const cleaned = input.replace(/\s/g, "");
    if (!isValidBase64(cleaned)) {
      return { result: "", error: "Invalid Base64 string" };
    }
    const result = decodeURIComponent(escape(atob(cleaned)));
    return { result };
  } catch {
    return { result: "", error: "Failed to decode Base64 string" };
  }
}

export function isValidBase64(input: string): boolean {
  return /^[A-Za-z0-9+/]*={0,2}$/.test(input) && input.length % 4 === 0;
}
