import { v1, v4, validate, version } from "uuid";

export function generateUuids(count: number, uuidVersion: "v1" | "v4" = "v4"): string[] {
  const generator = uuidVersion === "v1" ? v1 : v4;
  return Array.from({ length: Math.min(count, 100) }, () => generator());
}

export function validateUuid(uuid: string): { valid: boolean; version?: number } {
  if (!validate(uuid)) return { valid: false };
  return { valid: true, version: version(uuid) };
}
