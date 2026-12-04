import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('styles.css', 'utf8');

test('design system defines dark/light tokens and visible keyboard focus', () => {
  assert.match(css, /\[data-theme="dark"\]/);
  assert.match(css, /\[data-theme="light"\]/);
  assert.match(css, /--ice:\s*#[\da-f]{6}/i);
  assert.match(css, /:focus-visible\s*\{/);
});

test('responsive navigation and layout cover desktop, tablet and compact screens', () => {
  assert.match(css, /@media\s*\(min-width:\s*1200px\)/);
  assert.match(css, /@media\s*\(max-width:\s*960px\)/);
  assert.match(css, /@media\s*\(max-width:\s*640px\)/);
  assert.match(css, /@media\s*\(max-width:\s*420px\)/);
});

test('reduced-motion preference and hidden drawer are respected', () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.drawer\[hidden\]\s*\{\s*display:\s*none;\s*\}/);
});

test('primary showcase, project and support surfaces retain their visual contracts', () => {
  for (const selector of ['.hero-frame', '.cover-links', '.product-showroom', '.feat-ohana', '.vortex-live', '.ai-roster', '.cs-hero', '.agent-block']) {
    assert.ok(css.includes(selector), `missing design rule for ${selector}`);
  }
});
