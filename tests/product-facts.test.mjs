import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (file) => fs.readFileSync(file, "utf8");
const facts = JSON.parse(read("product-facts.json"));
const index = read("index.html");
const i18n = read("i18n.js");
const navigator = read("experience-navigator.js");
const changelog = read("CHANGELOG.md");
const pkg = JSON.parse(read("package.json"));

const { heroes, forms, rooms } = facts.ohana;

test("product facts: OHANA has one canonical count", () => {
  assert.equal(heroes, 12);
  assert.equal(forms, 60);
  assert.equal(rooms, 10);
  assert.equal(forms, heroes * facts.ohana.formsPerHero);
});

test("showroom card and bilingual copy use the canonical OHANA counts", () => {
  for (const [label, text] of [["index.html", index], ["i18n.js", i18n]]) {
    assert.match(text, new RegExp(`${heroes} personajes`), `${label}: falta ${heroes} personajes`);
    assert.match(text, new RegExp(`${forms} formas`), `${label}: falta ${forms} formas`);
    assert.match(text, new RegExp(`${rooms} salas`), `${label}: falta ${rooms} salas`);
  }
});

test("experience navigator never advertises the old 10/50 roster", () => {
  assert.match(navigator, new RegExp(`${heroes} héroes`), "navigator: falta el roster actual en español");
  assert.match(navigator, new RegExp(`${forms} formas`), "navigator: falta el total actual de formas");
  assert.match(navigator, new RegExp(`${heroes} heroes`), "navigator: falta el roster actual en inglés");
  assert.doesNotMatch(navigator, /10 héroes|10 heroes|50 formas|50 forms/);
});

test("release changelog and package version agree", () => {
  const heading = changelog.match(/^#\s+(\d+\.\d+\.\d+)/m);
  assert.ok(heading, "CHANGELOG: falta una versión en el primer encabezado");
  assert.equal(pkg.version, heading[1], "package.json y CHANGELOG deben compartir versión");
  const firstRelease = changelog.split(/^#\s+\d+\.\d+\.\d+/m)[1] || "";
  assert.match(firstRelease, new RegExp(`${heroes} heroes`), "CHANGELOG: falta el roster actual");
  assert.match(firstRelease, new RegExp(`${forms} forms`), "CHANGELOG: falta el total actual de formas");
});
