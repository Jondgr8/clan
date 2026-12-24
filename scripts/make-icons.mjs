// Renders the app icons from the logomark in public/favicon.svg into /public.
// usage: node scripts/make-icons.mjs
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const root = new URL('..', import.meta.url);
const mark = readFileSync(new URL('public/favicon.svg', root), 'utf8');

// The browser tab shows the bare mark; home-screen icons need a background
const icons = [
  { file: 'favicon.png', size: 64, radius: 0, glyph: 1, background: 'transparent' },
  { file: 'icon-192.png', size: 192, radius: 0.24, glyph: 0.62, background: '#fff' },
  { file: 'icon-512.png', size: 512, radius: 0.24, glyph: 0.62, background: '#fff' },
  { file: 'icon-maskable-512.png', size: 512, radius: 0, glyph: 0.5, background: '#fff' },
  { file: 'apple-touch-icon.png', size: 180, radius: 0, glyph: 0.6, background: '#fff' },
];

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const { file, size, radius, glyph, background } of icons) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>
    body { margin: 0 }
    div { width: ${size}px; height: ${size}px; border-radius: ${radius * size}px; background: ${background};
          display: grid; place-items: center }
    svg { width: ${glyph * size}px }
  </style><div>${mark}</div>`);
  await page.screenshot({ path: new URL(`public/${file}`, root).pathname, omitBackground: true });
}
await browser.close();
