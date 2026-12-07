import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const STRICT = process.argv.includes("--strict");
const failures = [];
const passes = [];

const required = [
  "index.html",
  "main.js",
  "i18n.js",
  "styles.css",
  "README.md",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "favicon.svg",
  "package.json",
  ".gitignore",
  ".editorconfig",
  "SECURITY.md",
  "boot.js"
];

function file(name) {
  return path.join(ROOT, name);
}

function exists(name) {
  return fs.existsSync(file(name));
}

function read(name) {
  return fs.readFileSync(file(name), "utf8");
}

function check(label, condition, detail = "") {
  if (condition) {
    passes.push(label);
    console.log("PASS " + label + (detail ? " — " + detail : ""));
  } else {
    failures.push(label);
    console.log("FAIL " + label + (detail ? " — " + detail : ""));
  }
}

function count(text, pattern) {
  return (text.match(pattern) || []).length;
}

console.log("SYSTEMS LAB — STRICT QUALITY GATE");
console.log("ROOT:", ROOT);
console.log("");

for (const name of required) {
  check("required:" + name, exists(name));
}

const html = read("index.html");
const main = read("main.js");
const cover = read("cover-canvas.js");
const i18n = read("i18n.js");
const css = read("styles.css");
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
const pkgText = read("package.json");
const workflow = read(".github/workflows/quality.yml");

let pkg = {};
try {
  pkg = JSON.parse(pkgText);
} catch {
  failures.push("package-json");
  console.log("FAIL package-json — invalid JSON");
}

check("html:doctype", /^<!doctype html>/i.test(html));
check("html:lang", /<html[^>]+lang="(?:es|en)"/i.test(html));
check("html:viewport", /name="viewport"/i.test(html));
check("html:description", /name="description"/i.test(html));
check("html:canonical", html.includes('rel="canonical" href="https://gracianb.github.io/systems-lab/"'));
check("html:og-type", /property="og:type"[^>]+content="website"/i.test(html));
check("html:twitter-card", /name="twitter:card"/i.test(html));
check("html:csp", /Content-Security-Policy/i.test(html) && /script-src 'self'/i.test(html) && /style-src-attr 'unsafe-inline'/i.test(html));
check("html:csp-no-ignored-directive", !/frame-ancestors/.test(html));
check("html:prepaint-boot", /<script src="\.\/boot\.js\?v=lab-v5"><\/script>/i.test(html));
check("html:json-ld", /<script type="application\/ld\+json">/i.test(html));
check("html:referrer", /name="referrer"[^>]+strict-origin-when-cross-origin/i.test(html));
check("html:skip-link", /href="#main"/i.test(html));
check("html:main-landmark", /<main[^>]+id="main"/i.test(html));
check("html:menu-controls", /aria-controls="drawer"/i.test(html));
check("html:drawer-dialog", /id="drawer"[^>]*role="dialog"/i.test(html) && /aria-modal="true"/i.test(html) && /aria-hidden="true"/i.test(html));
check("html:iframe-title", /<iframe\b[^>]*title="[^"]+"[^>]*>/i.test(html));
check("html:inline-handlers", count(html, /son[a-z]+s*=/gi) === 0);

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
check("html:unique-ids", duplicates.length === 0, duplicates.join(", ") || "none");

const targetBlankTags = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map((m) => m[0]);
const unsafeBlank = targetBlankTags.filter((tag) => !/rel="[^"]*noopener[^"]*"/i.test(tag));
check("html:external-links", unsafeBlank.length === 0, unsafeBlank.length ? unsafeBlank.join("\n") : "noopener present");

check("html:no-javascript-hrefs", !/href\s*=\s*["']javascript:/i.test(html));

check("ecosystem:revops-public-demo", html.includes("https://gracianb.github.io/revops-studio/demo.html") && html.includes('data-i18n="revopsStatus"'));
check("ecosystem:private-sources-not-linked", !/href=["']https:\/\/github\.com\/GracianB\/(?:aigoritmo|cutter-studio)/i.test(html));
check("ecosystem:cutter-private", html.includes("CUTTER STUDIO") && !/href=["\']https:\/\/github\.com\/GracianB\/cutter-studio/i.test(html));

check("html:single-explorer", (html.match(/class="cover-links"/g) || []).length === 1 && !html.includes("hero-rail") && !html.includes("class=\"pills\""));
check("html:no-localhost-cta", !/href=["\']http:\/\/127\.0\.0\.1/.test(html));
check("js:no-retired-canvas", !main.includes(".fx-net") && !main.includes("PLAY MAX PASS"));
check("canvas:static-mobile", /window\.innerWidth < 768/.test(cover) && /isStatic\(\)/.test(cover));
check("html:intro-single-owner", !/setTimeout\(function \(\) \{ document\.documentElement\.classList\.add\("intro-done"\)/.test(html));

const i18nKeyMatches = [...i18n.matchAll(/^\s{4}([A-Za-z0-9_]+):/gm)].map((m) => m[1]);
const i18nKeys = [...new Set(i18nKeyMatches)];
const htmlKeys = [...html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)].map((m) => m[1]);
const missingKeys = [...new Set(htmlKeys.filter((key) => !i18nKeys.includes(key)))];
check("i18n:key-coverage", missingKeys.length === 0, missingKeys.join(", ") || "complete");
check("i18n:both-locales", /moreTitle:[^\n]+/.test(i18n) && (i18n.match(/moreTitle:/g) || []).length === 2);
const programmaticKeys = new Set(["htmlLang", "title"]);
const unusedKeys = i18nKeys.filter((key) => !htmlKeys.includes(key) && !programmaticKeys.has(key));
check("i18n:no-retired-keys", unusedKeys.length === 0, unusedKeys.join(", ") || "clean");

const syntax = spawnSync(process.execPath, ["--check", file("main.js")], { encoding: "utf8" });
check("js:syntax", syntax.status === 0, (syntax.stderr || "").trim() || "node --check");

check("js:no-eval", count(main, /\beval\s*\(/g) === 0);
check("js:no-new-function", count(main, /\bnew Function\b/g) === 0);
check("js:no-document-write", count(main, /document\.write/g) === 0);
check("js:menu-state", count(main, /let menuOpen = false;/g) === 1 && count(main, /setMenu\(!menuOpen\)/g) === 1);
check("js:active-location", /aria-current\", \"location\"/.test(main));
check("js:menu-escape", count(main, /e\.key === "Escape"/g) === 1);
check("js:menu-focus-return", /menuReturnFocus/.test(main) && /target\?\.focus\(\)/.test(main));
check("js:menu-focus-trap", /e\.key === "Tab"/.test(main) && /focusable = \[\.\.\.drawer\.querySelectorAll/.test(main));
check("js:canvas-visibility", /document\.addEventListener\(\x27visibilitychange\x27/.test(cover) && /document\.hidden/.test(cover));
check("js:canvas-cancel", /cancelAnimationFrame\(frame\)/.test(cover));
check("js:no-exposed-integrations", !/LAB_(?:GAS|ZENDESK)|script\.google\.com\/macros/i.test(main));
check("js:no-retired-demo-selectors", !/q-name|out-find|q-seg|out-mail|q-machine|q-kind|out-mant|data-run=/i.test(main));
check("js:view-transition-bound", /document\.startViewTransition\(\(\) => applyTheme\(\)\)/.test(main));
check("js:view-transition-progressive", /typeof document\.startViewTransition === "function"/.test(main) && /catch \{ applyTheme\(\); \}/.test(main));
check("js:storage-fallback", /try \{ localStorage\.setItem/.test(main) && /try \{\s*const s = localStorage\.getItem/.test(main));
check("js:match-media-fallback", /typeof window\.matchMedia === "function"/.test(main));
check("js:raf-fallback", /typeof window\.requestAnimationFrame === "function"/.test(main));

const important = count(css, /!important/g);
const cssBytes = fs.statSync(file("styles.css")).size;
const CSS_BUDGET_BYTES = 44_000;
check("css:no-important", important === 0, String(important));
check("css:budget", cssBytes <= CSS_BUDGET_BYTES, cssBytes + " / " + CSS_BUDGET_BYTES + " bytes");
check("css:focus-visible", /:focus-visible/.test(css));
check("css:reduced-motion", /prefers-reduced-motion:\s*reduce/.test(css));
check("css:hidden-contract", /\.drawer\[hidden\]\s*\{\s*display:\s*none;/.test(css));


check("seo:robots-sitemap", robots.includes("Sitemap: https://gracianb.github.io/systems-lab/sitemap.xml"));
check("seo:sitemap-canonical", sitemap.includes("<loc>https://gracianb.github.io/systems-lab/</loc>"));
check("seo:sitemap-lastmod", /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap));

check("pkg:name", pkg.name === "systems-lab");
const changelogVersion = read("CHANGELOG.md").match(/^#\s+(\d+\.\d+\.\d+)/m)?.[1] || "";
check("pkg:version", pkg.version === "5.1.0" && changelogVersion === pkg.version);
check("pkg:check-script", pkg.scripts?.check?.includes("npm test") && pkg.scripts?.["test:browser"] === "playwright test --config=playwright.config.mjs");
check("pkg:node-engine", typeof pkg.engines?.node === "string" && pkg.engines.node.includes("24"));
check("css:no-retired-experiences", !/\.(?:hero-rail|rail-card|rail-building|rail-status|pills|hero-signal|fx-scan|fx-grid|fx-orb|stage-ring|pillars|method|feat-vortex|split)\b/.test(css));
check("ci:one-main-browser-matrix", !/\n\s*push:\s*\n\s*branches:\s*\[main\]/.test(workflow) && exists(".github/workflows/deploy.yml") && /npm run test:browser/.test(read(".github/workflows/deploy.yml")));
check("ci:read-only", /permissions:\s*\n\s+contents:\s*read/.test(workflow));
check("ci:no-feature-push-duplication", !/push:\s*\n(?:.|\n)*branches:\s*\n(?:.|\n)*feat\//.test(workflow));
check("ci:node-24", /node-version:\s*24/.test(workflow));
check("ci:runs-check", /run:\s*npm run check/.test(workflow));
check("ci:browser-matrix", /playwright install --with-deps chromium firefox webkit/.test(workflow) && /run:\s*npm run test:browser/.test(workflow));
check("test:runtime-contract", exists("tests/runtime.test.mjs") && /retains Document receiver/.test(read("tests/runtime.test.mjs")));
check("test:browser-contract", exists("tests/browser/systems-lab.spec.mjs") && /pageerror/.test(read("tests/browser/systems-lab.spec.mjs")) && /console/.test(read("tests/browser/systems-lab.spec.mjs")));
check("test:single-playwright-config", exists("playwright.config.mjs") && !exists("playwright.config.js") && pkg.scripts["test:browser"].includes("--config=playwright.config.mjs"));
check("test:playwright-matrix", exists("playwright.config.mjs") && /Desktop Firefox/.test(read("playwright.config.mjs")) && /Desktop Safari/.test(read("playwright.config.mjs")) && /Pixel 7/.test(read("playwright.config.mjs")));

const sourceExtensions = new Set([".html", ".htm", ".js", ".mjs", ".cjs", ".css", ".json", ".jsonc", ".md", ".txt", ".xml", ".yml", ".yaml", ".svg", ".sh", ".ps1", ".py"]);

function walkTextFiles(dir, relative = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    if ([".git", "node_modules", "dist", "playwright-report", "test-results"].includes(entry.name)) continue;
    const rel = path.posix.join(relative, entry.name);
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...walkTextFiles(full, rel));
    else if (sourceExtensions.has(path.extname(entry.name).toLowerCase())) result.push(rel);
  }
  return result;
}

const sourceFiles = walkTextFiles(ROOT);
const sourceText = new Map();
for (const name of sourceFiles) {
  try { sourceText.set(name, fs.readFileSync(path.join(ROOT, name), "utf8")); }
  catch { /* Ignore unreadable edge cases. */ }
}

const codeText = [...sourceText.entries()].filter(([name]) => !name.startsWith("vendor/"));
const agentHtml = sourceText.get("bodytone-chatbot/frontend/index.html") ?? "";
const demoJs = sourceText.get("bodytone-chatbot/frontend/demo.js") ?? "";
const agentDemoCss = sourceText.get("bodytone-chatbot/frontend/demo.css") ?? "";
check("agent:exists", Boolean(agentHtml && demoJs && agentDemoCss));
check("agent:no-cdn-sanitizer", !/cdnjs\.cloudflare\.com\/ajax\/libs\/dompurify/i.test(agentHtml));
check("agent:text-only-messages", /p\.textContent = text/.test(demoJs));
check("agent:noindex", /name="robots"\s+content="noindex, nofollow"/i.test(agentHtml));
check("agent:referrer", /name="referrer"\s+content="strict-origin-when-cross-origin"/i.test(agentHtml));
check("agent:no-unused-attachments", !/type="file"/.test(agentHtml) && !/e\.target\.files|MAX_FILE|files-label|file-status/.test(demoJs));
check("agent:local-only", !/fetch\(/.test(demoJs) && /e\.origin !== u\.origin/.test(demoJs));
check("agent:reduced-motion", /prefers-reduced-motion:\s*reduce/.test(agentDemoCss));
check("security:no-eval-tree", codeText.every(([name, text]) => !/\beval\s*\(/.test(text)));
check("security:no-new-function-tree", codeText.every(([name, text]) => !/\bnew Function\b/.test(text)));
check("security:no-document-write-tree", codeText.every(([name, text]) => !/document\.write/.test(text)));

const dynamicInnerHtml = [...codeText]
  .filter(([name]) => /\.(?:js|mjs|cjs)$/i.test(name))
  .flatMap(([name, text]) => text.split("\n").map((line, index) => ({ name, index: index + 1, line })))
  .filter(({ line }) => /innerHTML\s*=/.test(line) && (/\+/.test(line) || /\$\{/.test(line)));
check("security:no-dynamic-innerhtml", dynamicInnerHtml.length === 0, dynamicInnerHtml.map((hit) => hit.name + ":" + hit.index).join(", ") || "clean");

const jsFiles = sourceFiles.filter((name) => !name.startsWith("vendor/") && /\.(?:js|mjs|cjs)$/i.test(name));
const syntaxFailures = jsFiles.filter((name) => spawnSync(process.execPath, ["--check", path.join(ROOT, name)], { encoding: "utf8" }).status !== 0);
check("js:syntax-tree", syntaxFailures.length === 0, syntaxFailures.join(", ") || jsFiles.length + " files");
const forbiddenPatterns = [
  ["google-apps-script-id", /AKfycb[A-Za-z0-9_-]+/],
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["github-token", /(?:ghp_|github_pat_)[A-Za-z0-9_]+/],
  ["openai-style-key", /(?:sk|rk)-[A-Za-z0-9_-]{20,}/]
];
for (const [label, pattern] of forbiddenPatterns) {
  const hits = sourceFiles.filter((name) => pattern.test(read(name)));
  check("security:no-" + label, hits.length === 0, hits.join(", ") || "clean");
}

console.log("");
console.log("RESULT");
console.log("PASS:", passes.length);
console.log("FAIL:", failures.length);

if (STRICT && failures.length) {
  process.exit(1);
}
