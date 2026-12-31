import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const main = readFileSync(join(root, "index.html"), "utf8");
const notFound = readFileSync(join(root, "404.html"), "utf8");
const publishedHtml = [
  "index.html",
  "404.html",
  "tron/index.html",
  "bodytone-chatbot/frontend/index.html",
  "demos/nexus-demo-experience/index.html",
  ...readdirSync(join(root, "exhibition")).filter(name => name.endsWith(".html")).map(name => `exhibition/${name}`)
];

function firstPartyTarget(fromFile, value) {
  const base = `https://systems-lab.test/${fromFile.replace(/\\/g, "/")}`;
  const url = new URL(value, base);
  let pathname = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  if (!pathname || pathname.endsWith("/")) pathname += "index.html";
  return join(root, pathname);
}

test("public navigation hashes reference real sections and have unique ids", () => {
  const ids = [...main.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate HTML ids can break deep-linking");
  for (const m of main.matchAll(/<a\b[^>]*\shref="#([^"]+)"/g)) {
    assert.ok(ids.includes(m[1]), `Broken in-page link #${m[1]}`);
  }
});

test("first-party script, CSS, image and iframe sources exist in the published tree", () => {
  const refs = [...main.matchAll(/<(?:a|link|script|img|iframe)\b[^>]*?\s(?:href|src|data-src)="([^"]+)"/g)].map(m => m[1]);
  for (const value of refs) {
    if (value.startsWith("#") || /^(?:https?:|data:|mailto:|tel:)/i.test(value)) continue;
    const url = new URL(value, "https://systems-lab.test/");
    let relative = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    if (!relative || relative.endsWith("/")) relative += "index.html";
    const target = join(root, relative);
    assert.ok(existsSync(target) && statSync(target).isFile(), `Missing first-party resource: ${value}`);
  }
});

test("published HTML avoids root-absolute internal links and dead first-party targets", () => {
  for (const file of publishedHtml) {
    const html = readFileSync(join(root, file), "utf8");
    const refs = [...html.matchAll(/<(?:a|link|script|img|iframe)\b[^>]*?\s(?:href|src|data-src)="([^"]+)"/g)].map(m => m[1]);
    for (const value of refs) {
      if (value.startsWith("#") || value.startsWith("?") || value.includes("${") || /^(?:https?:|data:|mailto:|tel:)/i.test(value)) continue;
      assert.equal(value.startsWith("/"), false, `${file} uses a root-absolute internal link: ${value}`);
      const target = firstPartyTarget(file, value);
      assert.ok(existsSync(target) && statSync(target).isFile(), `${file} missing first-party resource: ${value} -> ${relative(root, target)}`);
    }
  }
});

test("exhibition rooms return to the Louvre index with a relative link", () => {
  const home = readFileSync(join(root, "exhibition/intelligent-home.html"), "utf8");
  assert.match(home, /href="\.\/index\.html"/);
  assert.doesNotMatch(home, /href="\/experiences"/);
  for (const file of ["broken-network.html", "customer-success-lab.html", "intelligent-home.html", "synapse-lens.html"]) {
    const html = readFileSync(join(root, "exhibition", file), "utf8");
    assert.match(html, /href="\.\/index\.html"/, `${file} should link back to the exhibition index`);
  }
});

test("GuruSup Brain is fully removed from the published tree", () => {
  assert.equal(existsSync(join(root, "gurusup-brain")), false, "gurusup-brain/ must not remain in the repository");
  const published = ["index.html", "404.html", "sitemap.xml", "README.md", "robots.txt"];
  for (const file of published) {
    const text = readFileSync(join(root, file), "utf8");
    assert.doesNotMatch(text, /gurusup/i, `${file} still references GuruSup`);
  }
});

test("404 supports nested paths without third-party fonts or relative home links", () => {
  assert.match(notFound, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(notFound, /href="https:\/\/gracianb\.github\.io\/systems-lab\/"/);
  assert.doesNotMatch(notFound, /fonts\.googleapis|fonts\.gstatic|<script|<link rel="stylesheet"/i);
  assert.match(notFound, /prefers-color-scheme: light/);
  assert.match(notFound, /lang="en"/);
});
