import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const main=readFileSync("main.js","utf8");
const build=readFileSync("tools/build.mjs","utf8");
const css=readFileSync("showcase-interactions.css","utf8");

test("showroom enhancement preserves first-party build and CSP boundaries",()=>{
  assert.doesNotThrow(()=>new Script(main));
  assert.match(main,/showcase-interactions\.css/);
  assert.match(main,/document\.createElement\("dialog"\)/);
  assert.match(main,/dialog\.showModal\(\)/);
  assert.match(main,/textContent\s*=/);
  assert.doesNotMatch(main,/\.innerHTML\s*=/);
  assert.match(build,/showcase-interactions\.css/);
});

test("pointer interactions are capability-gated and respect reduced motion",()=>{
  assert.match(main,/\(hover: hover\) and \(pointer: fine\)/);
  assert.match(main,/prefers-reduced-motion: reduce/);
  assert.match(main,/pointercancel/);
  assert.match(main,/--tilt-x/);
  assert.match(css,/\.product-tile\.is-pointer-active/);
  assert.match(css,/prefers-reduced-motion:reduce/);
});

test("project dossiers expose status, description, stack and safe outbound destination",()=>{
  for(const token of ["product-access","product-tile-description","product-stack span","product-tile-actions a[href]"]) assert.ok(main.includes(token),token);
  assert.match(main,/aria-labelledby/);
  assert.match(main,/aria-describedby/);
  assert.match(main,/returnFocus\.focus\(\)/);
  assert.match(css,/\.showcase-dialog::backdrop/);
});
