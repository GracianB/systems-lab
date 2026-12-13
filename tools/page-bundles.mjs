import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export function bundlePage(html) {
  const bundles = [];
  for (const [extension, pattern, separator, tag] of [
    ["css", /<link rel="stylesheet" href="\.\/([^"?]+\.css)(?:\?[^"]*)?">/g, "\n", file => `<link rel="stylesheet" href="./${file}">`],
    ["js", /<script src="\.\/([^"?]+\.js)(?:\?[^"]*)?" defer><\/script>/g, "\n;\n", file => `<script src="./${file}" defer></script>`],
  ]) {
    const sources = [...html.matchAll(pattern)].map(([, file]) => file);
    if (!sources.length) continue;
    const contents = sources.map(file => readFileSync(file, "utf8")).join(separator);
    const hash = createHash("sha256").update(contents).digest("hex").slice(0, 12);
    const file = `systems-lab.${hash}.${extension}`;
    html = html.replace(pattern, (_, source) => source === sources[0] ? tag(file) : "");
    bundles.push({ file, contents, sources });
  }
  return { html, bundles };
}
