import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const source = readFileSync("product-showroom.js", "utf8");
const styles = readFileSync("product-fieldnotes.css", "utf8");
const build = readFileSync("tools/build.mjs", "utf8");

test("seven project dossiers explain real capabilities and boundaries in both languages", () => {
  assert.doesNotThrow(() => new Script(source));
  assert.equal((source.match(/title: "/g) || []).length, 7);
  for (const phrase of ["Llama · Qwen · Arcana · Arcano", "rules engine: not machine learning", "motor de reglas: no es aprendizaje automático", "private customer tickets", "datos ficticios", "Vórtice", "Doce personajes"]) {
    assert.ok(source.toLocaleLowerCase().includes(phrase.toLocaleLowerCase()), phrase);
  }
  assert.match(source, /textContent\s*=/);
  assert.doesNotMatch(source, /\.innerHTML\s*=/);
});

test("field notes are keyboard-native, localized on language changes and motion-aware", () => {
  assert.match(source, /document\.createElement\("details"\)/);
  assert.match(source, /MutationObserver/);
  assert.match(source, /product-fieldnotes\.css/);
  assert.match(styles, /summary:focus-visible/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});

test("all dynamically requested stylesheets are part of the explicit public build", () => {
  assert.match(build, /product-fieldnotes\.css/);
  assert.match(build, /Dynamically requested enhancement files/);
  assert.match(build, /Missing dynamically loaded asset/);
});
