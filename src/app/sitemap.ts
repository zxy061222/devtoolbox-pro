import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://devtoolbox.pro";

const staticPages = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/tools", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/login", priority: 0.3, changeFrequency: "monthly" as const },
  { path: "/signup", priority: 0.5, changeFrequency: "monthly" as const },
];

const toolSlugs = [
  "json-formatter", "base64-encoder", "jwt-decoder", "timestamp-converter",
  "uuid-generator", "yaml-json-converter", "regex-tester", "diff-checker",
  "color-converter", "markdown-previewer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticPages.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  const toolEntries = toolSlugs.map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...toolEntries];
}