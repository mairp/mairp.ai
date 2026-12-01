#!/usr/bin/env node
// Generates the social card (public/og.png, 1200×630), the Apple touch icon,
// favicon.ico and favicon.svg from the mark, in the drafting-paper identity.
// Fonts: static Latin cuts of Instrument Sans and IBM Plex Mono (OFL), committed
// in scripts/assets.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { tileSvg, PAPER, PAPER_LIGHT, INK, INK_LINE, SAGE, SAGE_INK } from './mark.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fonts = ['InstrumentSans-SemiBold', 'InstrumentSans-Medium', 'IBMPlexMono-Medium'].map((f) => join(root, `scripts/assets/${f}.ttf`));
const SANS = 'Instrument Sans';
const MONO = 'IBM Plex Mono';
const GRAPHITE = '#5b5549';

function png(svg, width) {
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: SANS },
  }).render().asPng();
}

// The sheet: paper, an engineering grid (major line every fifth cell), a vignette.
const sheet = (w, h) => `
  <defs>
    <pattern id="minor" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#3c3428" stroke-opacity=".08" stroke-width="1" /></pattern>
    <pattern id="major" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="url(#minor)" /><path d="M120 0H0V120" fill="none" stroke="#3c3428" stroke-opacity=".15" stroke-width="1" /></pattern>
    <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#3c2d19" stop-opacity="0" /><stop offset="1" stop-color="#3c2d19" stop-opacity=".16" /></radialGradient>
    <radialGradient id="lens" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#f7f4ee" /><stop offset="1" stop-color="#e0d9cc" /></radialGradient>
    <filter id="lift" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#322819" flood-opacity=".26" /></filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${PAPER}" />
  <rect width="${w}" height="${h}" fill="url(#major)" />`;

// The hero drawing at rest: two spines, two leaves, both verified.
const fabric = (() => {
  const wire = (d) => `<path d="${d}" fill="none" stroke="#2a2722" stroke-width="2.2" stroke-linecap="round" />`;
  const lit = (d) => `<path d="${d}" fill="none" stroke="${SAGE}" stroke-width="4" stroke-linecap="round" />`;
  const chip = (x, y, w, h, label, fill = PAPER_LIGHT, stroke = INK_LINE, color = INK) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2.2" filter="url(#lift)" />` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 7}" font-family="${SANS}" font-weight="500" font-size="20" fill="${color}" text-anchor="middle">${label}</text>`;
  const chk = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="${PAPER_LIGHT}" stroke="${SAGE_INK}" stroke-width="2.2" /><path d="M${x - 7} ${y + 1}l5 5 9-10.500" fill="none" stroke="${SAGE_INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />`;
  return `<g transform="translate(770 70)">
    <circle cx="190" cy="250" r="235" fill="url(#lens)" />
    <circle cx="190" cy="250" r="235" fill="url(#major)" />
    <circle cx="190" cy="250" r="235" fill="none" stroke="#3c3428" stroke-opacity=".3" stroke-width="1.5" />
    ${wire('M190 92V130M190 180C190 215 85 205 85 240M190 180C190 215 295 205 295 240')}
    ${wire('M85 296V370M295 296V370M85 296C85 335 295 330 295 370M295 296C295 335 85 330 85 370')}
    ${lit('M190 180C190 215 85 205 85 240M85 296V370')}${lit('M190 180C190 215 295 205 295 240M295 296V370')}
    <rect x="10" y="20" width="360" height="72" rx="14" fill="${INK}" filter="url(#lift)" />
    <text x="34" y="50" font-family="${SANS}" font-weight="500" font-size="16" fill="#bdb6a8">Intent, in plain language</text>
    <text x="34" y="77" font-family="${MONO}" font-size="17" fill="#ffffff">stretch this mac-vrf across both leaves</text>
    ${chip(65, 130, 250, 50, 'agents and controllers')}
    ${chip(15, 240, 140, 56, 'spine 1')}${chip(225, 240, 140, 56, 'spine 2')}
    ${chip(15, 370, 140, 56, 'leaf 1', SAGE, SAGE_INK, '#ffffff')}${chip(225, 370, 140, 56, 'leaf 2', SAGE, SAGE_INK, '#ffffff')}
    ${chk(155, 371)}${chk(365, 371)}
  </g>`;
})();

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${sheet(1200, 630)}
  ${fabric}
  <rect width="1200" height="630" fill="url(#vig)" />
  <text x="70" y="108" font-family="${MONO}" font-size="20" fill="${GRAPHITE}">Abu Dhabi. Network, cloud and AI infrastructure.</text>
  <text x="62" y="282" font-family="${SANS}" font-weight="600" font-size="178" letter-spacing="-9" fill="${INK}">Marlon</text>
  <text x="62" y="430" font-family="${SANS}" font-weight="600" font-size="178" letter-spacing="-9" fill="${INK}">Paz</text>
  <text x="72" y="500" font-family="${SANS}" font-weight="500" font-size="30" fill="${INK}">I build network, cloud and AI infrastructure</text>
  <text x="72" y="540" font-family="${SANS}" font-weight="500" font-size="30" fill="${INK}">that proves its own changes.</text>
  <rect x="70" y="568" width="250" height="38" rx="10" fill="${INK}" />
  <circle cx="92" cy="587" r="6" fill="#a8d3bb" />
  <text x="108" y="594" font-family="${SANS}" font-weight="600" font-size="19" fill="#ffffff">Verified on device</text>
  <text x="1130" y="596" font-family="${MONO}" font-size="24" fill="${SAGE_INK}" text-anchor="end">mairp.ai</text>
</svg>`;
writeFileSync(join(root, 'public/og.png'), png(og, 1200));

writeFileSync(join(root, 'public/apple-touch-icon.png'), png(tileSvg(180).replace(/rx="[^"]+"/, 'rx="0"'), 180));

// favicon.ico: one 32×32 PNG wrapped in an ICO header
const p32 = png(tileSvg(32), 32);
const ico = Buffer.alloc(22);
ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt8(0, 8); ico.writeUInt8(0, 9);
ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(p32.length, 14); ico.writeUInt32LE(22, 18);
writeFileSync(join(root, 'public/favicon.ico'), Buffer.concat([ico, p32]));

writeFileSync(join(root, 'public/favicon.svg'), tileSvg(32));

console.log('gen-og: public/og.png, apple-touch-icon.png, favicon.ico, favicon.svg');
