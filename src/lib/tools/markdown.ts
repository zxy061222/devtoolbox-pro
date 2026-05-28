import { marked } from "marked";

export function renderMarkdown(input: string): { html: string; error?: string } {
  try {
    const html = marked.parse(input, { async: false }) as string;
    return { html };
  } catch (e) {
    return { html: "", error: e instanceof Error ? e.message : "Failed to render Markdown" };
  }
}