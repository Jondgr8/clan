// Makes the PDFs in src/assets/docs. Run again after changing their text: node scripts/make-docs.mjs
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { chromium } from '@playwright/test';

const font = readFileSync('node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2').toString('base64');
const docs = {
  'clan-rules': `<h1>Clan rules</h1><p class="lead">Niko na Ndiritu</p>
    <ol><li>Check that something is true before you share it.</li><li>Be respectful to everyone.</li><li>No spam or unwanted promotion.</li><li>Respect different opinions.</li></ol>`,
  'record-so-far': `<h1>Ndiritu Muriithi: the record so far</h1><p class="lead">A short timeline, from public reports</p>
    <dl><dt>2007–2013</dt><dd>MP for Laikipia West and Assistant Minister for Industrialisation under President Kibaki.</dd>
    <dt>2017</dt><dd>Elected Governor of Laikipia as an independent, after losing the Jubilee nomination.</dd>
    <dt>2022</dt><dd>Lost the seat to Joshua Irungu.</dd>
    <dt>December 2024</dt><dd>Sworn in as chairperson of the Kenya Revenue Authority.</dd>
    <dt>2026</dt><dd>Took over as Kenya Reform Party leader and announced he is running for Governor again.</dd></dl>`,
};

mkdirSync('src/assets/docs', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const [name, body] of Object.entries(docs)) {
  await page.setContent(`<!doctype html><html lang="en"><title>${body.match(/<h1>(.*?)<\/h1>/)[1]}</title><style>
    @font-face { font-family: Jakarta; src: url(data:font/woff2;base64,${font}); font-weight: 200 800; }
    body { margin: 0; color: #1a1a1a; font: 500 13pt/1.6 Jakarta; }
    h1 { margin: 0; font-size: 26pt; line-height: 1.2; letter-spacing: -0.03em; }
    .lead { margin: 6pt 0 28pt; padding-bottom: 18pt; border-bottom: 2pt solid #0060d6; color: #777; }
    li { margin-bottom: 12pt; padding-left: 6pt; } li::marker { color: #0060d6; font-weight: 800; }
    dl { display: grid; grid-template-columns: 105pt 1fr; gap: 16pt; margin: 0; } dt { color: #0060d6; font-weight: 700; } dd { margin: 0; }
  </style>${body}</html>`);
  await page.evaluate(() => document.fonts.ready);
  const path = `src/assets/docs/${name}.pdf`;
  await page.pdf({ path, format: 'A4', margin: { top: '22mm', right: '20mm', bottom: '22mm', left: '20mm' } });
  console.log(path, `${Math.round(statSync(path).size / 1024)} KB`);
}
await browser.close();
