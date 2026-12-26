import fs from "node:fs";
import path from "node:path";

const DOCS_URL = "https://docs.supasidebar.com";
const CONTENT_DIR = path.join(process.cwd(), "content");

function collectMdxFiles(dir, relPrefix = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name.startsWith("_")) continue;
    const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const absPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...collectMdxFiles(absPath, relPath));
    } else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
      files.push({ relPath });
    }
  }

  return files;
}

function fileToRoute(relPath) {
  const withoutExt = relPath.replace(/\.mdx?$/, "");
  if (withoutExt === "index") return "";
  if (withoutExt.endsWith("/index")) {
    return `/${withoutExt.slice(0, -"/index".length)}`;
  }
  return `/${withoutExt}`;
}

export default function sitemap() {
  const files = collectMdxFiles(CONTENT_DIR);
  const routes = files.map(({ relPath }) => {
    const route = fileToRoute(relPath);
    return {
      url: route ? `${DOCS_URL}${route}` : DOCS_URL,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1.0 : 0.7,
    };
  });

  routes.sort((a, b) => a.url.localeCompare(b.url));
  return routes;
}
