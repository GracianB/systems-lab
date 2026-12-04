import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const js=readFileSync("product-showroom.js","utf8");
const css=readFileSync("product-collection.css","utf8");
const build=readFileSync("tools/build.mjs","utf8");

test("saved project collection persists safely and filters the product catalogue",()=>{
  assert.doesNotThrow(()=>new Script(js));
  assert.match(js,/systems-lab:collection:v1/);
  assert.match(js,/JSON\.parse\(localStorage\.getItem/);
  assert.match(js,/favoritesOnly \|\| saved\.has\(key\)/);
  assert.match(js,/window\.addEventListener\("storage"/);
  assert.match(js,/aria-pressed/);
  assert.match(js,/textContent\s*=/);
  assert.doesNotMatch(js,/\.innerHTML\s*=/);
});

test("comparison is capped, keyboard accessible, and explains status and boundaries",()=>{
  assert.match(js,/const MAX_COMPARE = 3/);
  assert.match(js,/function renderComparison\(\)/);
  assert.match(js,/aria-labelledby/);
  for(const field of ["category","access","overview","tools","boundary"]) assert.ok(js.includes(`label: t.${field}`),field);
  assert.match(css,/\.collection-dialog::backdrop/);
  assert.match(css,/\.collection-table-wrap/);
  assert.match(css,/prefers-reduced-motion:reduce/);
});

test("collection enhancement styles ship in the allow-listed build",()=>{
  assert.match(js,/product-collection\.css/);
  assert.match(build,/product-collection\.css/);
});
