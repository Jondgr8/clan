// Renders the app icons (a placeholder "T" in the brand blue) into /public.
// usage: node scripts/make-icons.mjs
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const root = new URL('..', import.meta.url);
const font = readFileSync(
  new URL('node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2', root),
).toString('base64');

const icons = [
  { file: 'favicon.png', size: 64, radius: 0.25, glyph: 0.68 },
  { file: 'icon-192.png', size: 192, radius: 0.24, glyph: 0.62 },
  { file: 'icon-512.png', size: 512, radius: 0.24, glyph: 0.62 },
  { file: 'icon-maskable-512.png', size: 512, radius: 0, glyph: 0.5 },
  { file: 'apple-touch-icon.png', size: 180, radius: 0, glyph: 0.6 },
];

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const { file, size, radius, glyph } of icons) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>
    @font-face { font-family: PJS; src: url(data:font/woff2;base64,${font}); font-weight: 200 800 }
    body { margin: 0 }
    div { width: ${size}px; height: ${size}px; border-radius: ${radius * size}px; background: #0061d7; color: #fff;
          display: grid; place-items: center; font: 800 ${glyph * size}px/1 PJS }
  </style><div>T</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`public/${file}`, root).pathname, omitBackground: true });
}
await browser.close();
