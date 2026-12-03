#!/usr/bin/env node
/**
 * Automated verification for UIzBENTO build outputs, card uniqueness,
 * SVG sprite integrity, placeholder cleanup, and registry sync.
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const rootDir = process.cwd();
const read = rel => fs.readFileSync(path.join(rootDir, rel), 'utf8');

const indexHtml = read('index.html');
const stylesCss = read('styles.css');
const registry = JSON.parse(read('registry.json'));
const llmsTxt = read('llms.txt');

// 1. Placeholder cleanup checks
assert.ok(!indexHtml.includes('REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN'), 'Found leftover Search Console placeholder token');
assert.ok(!indexHtml.includes('G-XXXXXXXXXX'), 'Found leftover G-XXXXXXXXXX GA placeholder');

// 2. Symbol sprite uniqueness and SVG <use> reference integrity
const symbolIds = [...indexHtml.matchAll(/<symbol\s+id="([^"]+)"/g)].map(m => m[1]);
const symbolSet = new Set(symbolIds);
assert.equal(symbolIds.length, symbolSet.size, 'Duplicate <symbol id> detected in SVG sprite');

const unitStart = indexHtml.indexOf('<div class="unit" data-primary>');
const mainEnd = indexHtml.indexOf('</main>', unitStart);
const primaryHtml = indexHtml.slice(unitStart, mainEnd);

const brokenRefs = [];
for (const m of primaryHtml.matchAll(/<use\b[^>]*href="#([^"]+)"/g)) {
  if (!symbolSet.has(m[1])) brokenRefs.push(m[1]);
}
assert.equal(brokenRefs.length, 0, `Broken SVG <use> references: ${[...new Set(brokenRefs)].join(', ')}`);

// 3. Card count, aria-labels, and per-section ID uniqueness
assert.equal(registry.totalCards, 203, `Expected 203 cards in registry.json, got ${registry.totalCards}`);
assert.equal(registry.cards.length, 203, 'registry.cards length mismatch');

const seenPerSection = new Map();
for (const card of registry.cards) {
  assert.ok(card.ariaLabel || card.title, `Card #${card.index} (${card.id}) missing ariaLabel and title`);
  const key = `${card.section}:${card.idAttr}:${card.id}`;
  assert.ok(!seenPerSection.has(key), `Duplicate card identifier in section: ${key}`);
  seenPerSection.set(key, true);
}

// 4. Required CSS rules compiled into styles.css
for (const snippet of [
  'minmax(var(--u),auto)',
  '.uiz-topbar',
  '.about-dialog',
  '.unit.is-filtered',
  'overscroll-behavior:contain'
]) {
  assert.ok(stylesCss.includes(snippet), `Missing expected CSS rule/token in styles.css: ${snippet}`);
}

// 5. llms.txt & public/ build artifacts exist
assert.ok(llmsTxt.includes('203-card'), 'llms.txt missing 203-card summary');
assert.ok(llmsTxt.includes('/registry.json'), 'llms.txt missing /registry.json link');

const publicDir = path.join(rootDir, 'public');
for (const asset of ['index.html', 'styles.css', 'registry.json', 'llms.txt', 'favicon.svg', 'og-image.png', 'robots.txt', 'sitemap.xml']) {
  const p = path.join(publicDir, asset);
  assert.ok(fs.existsSync(p) && fs.statSync(p).size > 0, `Missing or empty public asset: public/${asset}`);
}

console.log(`PASS: Verified ${registry.totalCards} unique cards, ${symbolIds.length} SVG symbols, 0 broken icon refs, 0 placeholders, and all public/ build artifacts.`);
