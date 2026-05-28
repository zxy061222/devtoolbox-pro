export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  isValid: boolean;
  expiresAt?: Date;
  isExpired: boolean;
  issuedAt?: Date;
}

export function decodeJwt(token: string): DecodedJwt & { error?: string } {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      return { error: "Invalid JWT format", header: {}, payload: {}, signature: "", isValid: false, isExpired: false };
    }

    const header = JSON.parse(base64UrlDecode(parts[0]));
    const payload = JSON.parse(base64UrlDecode(parts[1]));
    const signature = parts[2];

    const now = Math.floor(Date.now() / 1000);
    const isExpired = payload.exp ? payload.exp < now : false;
    const expiresAt = payload.exp ? new Date((payload.exp as number) * 1000) : undefined;
    const issuedAt = payload.iat ? new Date((payload.iat as number) * 1000) : undefined;

    return { header, payload, signature, isValid: !isExpired, expiresAt, isExpired, issuedAt };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "Failed to decode JWT",
      header: {}, payload: {}, signature: "", isValid: false, isExpired: false,
    };
  }
}

function base64UrlDecode(str: string): string {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return decodeURIComponent(escape(atob(str)));
}
