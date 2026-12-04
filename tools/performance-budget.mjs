import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const BUDGETS = {
  "index.html": 40000,
  "styles.css": 44000,
  "main.js": 18000,
  "i18n.js": 19000,
  "product-showroom.css": 13500,
  "product-showroom.js": 18000,
  "product-fieldnotes.css": 7000,
  "product-collection.css": 8000,
  "showcase-interactions.css": 9000,
  "boot.js": 1000,
  "cover-canvas.js": 6000,
  "experience-navigator.js": 12500,
  "experience-navigator.css": 6500,
  "bodytone-chatbot/frontend/index.html": 3000,
  "bodytone-chatbot/frontend/demo.js": 10000,
  "bodytone-chatbot/frontend/demo.css": 10000
};

let total = 0;
let compressed = 0;
let failures = 0;
console.log("SYSTEMS LAB — PERFORMANCE BUDGET");
for (const [name, budget] of Object.entries(BUDGETS)) {
  const bytes = fs.statSync(path.join(ROOT, name)).size;
  total += bytes;
  compressed += gzipSync(fs.readFileSync(path.join(ROOT, name))).length;
  const ok = bytes <= budget;
  console.log((ok ? "PASS " : "FAIL ") + name + " — " + bytes + " / " + budget + " bytes");
  if (!ok) failures++;
}
const aggregateBudget = 200000;
console.log((total <= aggregateBudget ? "PASS " : "FAIL ") + "first-party surface — " + total + " / " + aggregateBudget + " bytes");
if (total > aggregateBudget) failures++;
console.log("RESULT");
console.log("FAIL:", failures);
if (failures) process.exit(1);

console.log("Gzip surface:", compressed, "/ 64000 bytes");
if (compressed > 64000) process.exit(1);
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
