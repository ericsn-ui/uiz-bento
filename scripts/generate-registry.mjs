#!/usr/bin/env node
/**
 * Generates registry.json and llms.txt from index.html.
 * Zero external dependencies.
 */
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const unitStart = html.indexOf('<div class="unit" data-primary>');
const mainEnd = html.indexOf('</main>', unitStart);
if (unitStart < 0 || mainEnd < 0) {
  throw new Error('Could not locate <div class="unit" data-primary> ... </main> in index.html');
}
const primaryHtml = html.slice(unitStart, mainEnd);

const symbolIds = [...html.matchAll(/<symbol\s+id="([^"]+)"/g)].map(m => m[1]);

// Track section container starts inside primaryHtml
const sectionMarkers = [
  { name: 'dashboard', idx: primaryHtml.indexOf('<div class="bento">') },
  { name: 'widgets', idx: primaryHtml.indexOf('<div class="widgets"') },
  { name: 'seo', idx: primaryHtml.indexOf('<div class="seo-bento"') },
  { name: 'showcase', idx: primaryHtml.indexOf('<div class="showcase-bento"') },
  { name: 'gta-seo', idx: primaryHtml.indexOf('<div class="gta-bento"') }
].filter(s => s.idx >= 0).sort((a, b) => a.idx - b.idx);

const sectionAt = pos => {
  let current = 'dashboard';
  for (const s of sectionMarkers) {
    if (pos >= s.idx) current = s.name;
  }
  return current;
};

const classify = (sec, key, ariaLabel) => {
  if (sec === 'gta-seo') return ['gaming', 'seo'];
  if (sec === 'seo') return ['seo'];
  const k = key.toLowerCase();
  const txt = `${ariaLabel} ${k}`.toLowerCase();
  if (/^(gaming-fps|pad-battery|game-lobby|game-xp|gta-)/.test(k) || /\bgaming\b|\bgta\b|dualsense|match queue/.test(txt)) return ['gaming'];
  if (/^(cpu-cores|os-|window-tiler|airdrop-radar|linux-htop|wifi-meter|clip-history)/.test(k) || /\bmacos\b|\blinux\b|\bwindows\b|cross-os|os spotlight|firewall|airdrop|htop/.test(txt)) return ['os'];
  if (/ai-|aipromo|typing-ai|voice-agent|contrast|typescale|radii|cli-snippet|api-key|otp-verify|uptime|pr-review|feature-flags|deploy-pipe|radar-scan|magnetic-orbit|live-ticker|skeleton-shimmer|sync-ring|live-logs|biometric-lock|command-strip|split-compare|kanban-pulse|traffic-globe|build-bundle|webhook-retry|live-cursors|sql-profiler|tokens|3d-viewport/.test(k) || /\bai\b|\bapi\b|wcag|typography|radius|cli\b|ci\s*cd|sql|webhook|telemetry|bundle|passkey|feature flag/.test(txt)) return ['ai'];
  if (/revenue|mrr|net|earn|savings|invest|deposit|income|price|bid|eth|stock|auctions|forecast|swap|assets|btc|balance|spendings|monthly|mini-spark|paytype|confirm-tx|pricing|order-tracker|wallet/.test(txt)) return ['finance'];
  if (/music|album|poster|watched|showtimes|seats|photo|composer|quote|collection|sellers|meta|avatar|voice-wave|waveform-timeline|gradient-mesh/.test(txt)) return ['media'];
  return ['utilities'];
};

const stripTags = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const cards = [];
const articleRe = /<article\b([^>]*)>([\s\S]*?)<\/article>/g;
let m;
while ((m = articleRe.exec(primaryHtml)) !== null) {
  const attrs = m[1];
  const inner = m[2];
  const sec = sectionAt(m.index);
  const idMatch = attrs.match(/data-(card|c|sc)="([^"]+)"/);
  const ariaMatch = attrs.match(/aria-label="([^"]+)"/);
  const spanMatch = attrs.match(/data-(w|s)="([^"]+)"/) || attrs.match(/\b(sc-\d+)\b/);
  const clsMatch = attrs.match(/class="([^"]+)"/);
  const hMatch = inner.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/) || inner.match(/class="[^"]*\bhd-t\b[^"]*"[^>]*>([\s\S]*?)<\//);

  const id = idMatch ? idMatch[2] : `card-${cards.length + 1}`;
  const idAttr = idMatch ? `data-${idMatch[1]}` : 'index';
  const ariaLabel = ariaMatch ? ariaMatch[1] : '';
  const title = (hMatch ? stripTags(hMatch[1]) : ariaLabel || id);
  const icons = [...new Set([...inner.matchAll(/href="#(i-[^"]+)"/g)].map(x => x[1]))];
  const categories = classify(sec, id, ariaLabel);

  cards.push({
    index: cards.length + 1,
    id,
    idAttr,
    section: sec,
    title,
    ariaLabel,
    gridSpan: spanMatch ? (spanMatch[2] || spanMatch[1]) : null,
    categories,
    icons,
    classes: clsMatch ? clsMatch[1].split(/\s+/).filter(Boolean) : [],
    html: m[0]
  });
}

const registry = {
  $schema: 'https://uizbento.vercel.app/registry.schema.json',
  name: 'UIzBENTO (ZDS · UIZ)',
  version: '2.0.0',
  license: 'MIT',
  homepage: 'https://uizbento.vercel.app/',
  repository: 'https://github.com/ericsn-ui/uiz-bento',
  totalCards: cards.length,
  sections: sectionMarkers.map(s => ({
    id: s.name,
    count: cards.filter(c => c.section === s.name).length
  })),
  tokens: {
    themes: ['mono', 'lime', 'blue', 'indigo', 'ember', 'rose'],
    schemes: ['auto', 'light', 'dark'],
    materials: ['classic', 'glass'],
    densities: ['comfortable', 'compact'],
    fonts: ['system', 'editorial', 'geometric', 'humanist', 'swiss'],
    concentricCornerFormula: 'R_in = max(min(R_floor, R_card - 4px), R_card - CardPad)',
    cssVariables: [
      '--bg', '--surface', '--tile', '--label', '--secondary', '--fill', '--sep',
      '--accent', '--on-accent', '--accent-text', '--chart',
      '--card-pad', '--card-gap', '--inner-pad', '--r-card', '--r-floor', '--r-inner', '--r-ctrl',
      '--font-display', '--font-body', '--font-mono'
    ]
  },
  icons: symbolIds,
  cards
};

fs.writeFileSync(path.join(rootDir, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');

const sectionSummary = registry.sections.map(s => `- \`${s.id}\`: ${s.count} cards`).join('\n');
const llmsTxt = `# UIzBENTO (ZDS · UIZ)

> Zero-runtime, accessible ${cards.length}-card Bento UI component library in pure HTML, Tailwind CSS 3.4, and vanilla JavaScript.

## Core Resources
- Showcase: https://uizbento.vercel.app/
- Machine-Readable Component Registry (${cards.length} cards + markup + icons): https://uizbento.vercel.app/registry.json
- Repository: https://github.com/ericsn-ui/uiz-bento
- License: MIT

## Card Sections
${sectionSummary}

## Design System Rules for AI Agents
- **Concentric Corner Formula**: \`--r-inner: max(min(var(--r-floor), calc(var(--r-card) - 4px)), calc(var(--r-card) - var(--card-pad)))\` with \`corner-shape: squircle\` progressive enhancement.
- **Themes & URL Query State**: Supports \`?theme=mono|olive|cobalt|indigo|ember|rose&scheme=auto|light|dark&font=system|editorial|geometric|humanist|swiss&density=comfortable|compact&material=classic|glass&fw=html|react|vue|svelte|ai\`.
- **Accessibility Baseline**:
  - Use semantic \`<article class="card" aria-label="...">\` roots.
  - Minimum \`44px\` (\`2.75rem\`) interactive control targets (\`.btn\`, \`.switch\`).
  - Use \`tabular-nums\` (\`.tnum\`) on numeric KPIs, timers, and currency readouts.
  - Respect \`prefers-reduced-motion: reduce\` and \`forced-colors: active\`.
- **Self-Contained Export**: When copying or adapting cards from \`registry.json\`, inline the referenced SVG \`<symbol>\` paths from \`icons\` and include active \`:root\` CSS custom properties.
`;

fs.writeFileSync(path.join(rootDir, 'llms.txt'), llmsTxt);
console.log(`Generated registry.json (${cards.length} cards, ${symbolIds.length} icons) and llms.txt`);
