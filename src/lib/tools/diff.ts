import { diffLines } from "diff";

export interface DiffPart {
  value: string;
  added?: boolean;
  removed?: boolean;
}

export function computeDiff(left: string, right: string): DiffPart[] {
  return diffLines(left, right);
}

export function diffToUnified(left: string, right: string): string {
  const parts = diffLines(left, right);
  let result = "";
  for (const part of parts) {
    if (part.added) {
      result += part.value
        .split("\n")
        .filter((l) => l)
        .map((l) => `+ ${l}`)
        .join("\n") + "\n";
    } else if (part.removed) {
      result += part.value
        .split("\n")
        .filter((l) => l)
        .map((l) => `- ${l}`)
        .join("\n") + "\n";
    } else {
      result += part.value
        .split("\n")
        .filter((l) => l)
        .map((l) => `  ${l}`)
        .join("\n") + "\n";
    }
  }
  return result;
}
