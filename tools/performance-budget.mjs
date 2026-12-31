import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { bundlePage } from "./page-bundles.mjs";

const ROOT = process.cwd();
const BUDGETS = {
  "index.html": 44000,  // recruiter hero, proof lines, font preloads
  "i18n-it.js": 10500,
  "lab-gallery.css": 6800,
  "lab-gallery.js": 13500,
  "lab-ring.js": 3350,
  "lab-scenarios.js": 10500,
  "styles.css": 47000,
  "studio.css": 3200,
  "main.js": 18000,
  "i18n.js": 22000,
  "product-showroom.css": 14000,
  "product-showroom.js": 3500,
  "boot.js": 1000,
  "cover-canvas.js": 7400,
  "experience-navigator.js": 14500,
  "experience-navigator.css": 6500,
  "bodytone-chatbot/frontend/index.html": 3000,
  "bodytone-chatbot/frontend/demo.js": 10000,
  "bodytone-chatbot/frontend/demo.css": 10000
};

let total = 0;
const page = bundlePage(fs.readFileSync("index.html", "utf8"));
const bundledSources = new Set(page.bundles.flatMap(bundle => bundle.sources));
let compressed = gzipSync(page.html).length
  + page.bundles.reduce((size, bundle) => size + gzipSync(bundle.contents).length, 0);
let failures = 0;
console.log("SYSTEMS LAB — PERFORMANCE BUDGET");
for (const [name, budget] of Object.entries(BUDGETS)) {
  const bytes = fs.statSync(path.join(ROOT, name)).size;
  total += bytes;
  if (name !== "index.html" && !bundledSources.has(name)) {
    compressed += gzipSync(fs.readFileSync(path.join(ROOT, name))).length;
  }
  const ok = bytes <= budget;
  console.log((ok ? "PASS " : "FAIL ") + name + " — " + bytes + " / " + budget + " bytes");
  if (!ok) failures++;
}
const aggregateBudget = 220000; // recruiter copy, proof lines, family chrome
console.log((total <= aggregateBudget ? "PASS " : "FAIL ") + "first-party surface — " + total + " / " + aggregateBudget + " bytes");
if (total > aggregateBudget) failures++;
console.log("RESULT");
console.log("FAIL:", failures);
if (failures) process.exit(1);

console.log("Gzip surface:", compressed, "/ 70000 bytes");
if (compressed > 70000) process.exit(1);
const tronGzip = ["index.html", "tron.css", "tron.js", "scenarios.js"]
  .reduce((size, name) => size + gzipSync(fs.readFileSync(path.join(ROOT, "tron", name))).length, 0);
console.log("TRON on-demand gzip:", tronGzip, "/ 7500 bytes");
if (tronGzip > 7500) process.exit(1);
let imageBytes = 0;
for (const name of ['llama','qwen','arcana','arcano']) {
  const bytes = fs.statSync(path.join(ROOT, `assets/aigoritmo/${name}-poster.jpg`)).size;
  imageBytes += bytes;
  if (bytes > 60000) { console.error('FAIL poster:', name, bytes); process.exit(1); }
}
console.log('Lazy Aigoritmo posters:', imageBytes, '/ 220000 bytes');
if (imageBytes > 220000) process.exit(1);
let projectBytes = 0;
for (const name of ['ohana-v802.svg','vortex-cover.svg','vortex-cover-light.svg','revops-studio-visual.svg','bodytone-support-visual.svg','cutter-studio-visual.svg']) {
  const bytes = fs.statSync(path.join(ROOT, `assets/projects/${name}`)).size;
  projectBytes += bytes;
  if (bytes > 75000) { console.error('FAIL project preview:', name, bytes); process.exit(1); }
}
console.log('Lazy project previews:', projectBytes, '/ 190000 bytes');
if (projectBytes > 190000) process.exit(1);

const crystal = fs.statSync(path.join(ROOT, "assets/projects/crystal-ring.webp")).size;
console.log("Crystal cover:", crystal, "/ 110000 bytes");
if (crystal > 110000) process.exit(1);
