import { expect, test, type Page } from '@playwright/test';

const cards = (page: Page) => page.getByRole('list').getByRole('listitem');
const card = (page: Page, name: string) => page.getByRole('button', { name });
const imagesLoaded = (page: Page) =>
  page.locator('img').evaluateAll((els) => els.every((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0));

test('Tribe shows joined tribes and opens Join tribe', async ({ page }) => {
  await page.goto('/');
  await expect(cards(page)).toHaveCount(4);
  await card(page, 'Faith based & Non-profit').click();
  await expect(page).toHaveURL('/tribes/faith');
  await expect(page.getByRole('heading', { name: 'Faith based & Non-profit' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('link', { name: 'Add tribe' }).click();
  await expect(page).toHaveURL('/join');
  await expect(page.getByRole('heading', { name: 'Discover more communities' })).toBeVisible();
  await expect(cards(page)).toHaveCount(16);
  await expect(page.locator('[aria-pressed=true]')).toHaveCount(3);
  await expect.poll(() => imagesLoaded(page)).toBe(true);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/');
});

test('Back works when Join tribe is opened directly', async ({ page }) => {
  await page.goto('/join');
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/');
});

test('joining asks first, adds the tribe and survives a reload', async ({ page }) => {
  await page.goto('/join');
  const sheet = page.getByRole('dialog', { name: 'Join Sports' });
  await card(page, 'Sports').click();
  await sheet.getByRole('button', { name: 'Cancel' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(card(page, 'Sports')).toHaveAttribute('aria-pressed', 'false');

  await card(page, 'Sports').click();
  await sheet.getByRole('button', { name: 'Join tribe' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(card(page, 'Sports')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toHaveText('Joined Sports');
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(card(page, 'Sports')).toBeVisible();
  await page.reload();
  await expect(card(page, 'Sports')).toBeVisible();
});

test('leaving asks first; staying, Escape and the backdrop cancel', async ({ page }) => {
  await page.goto('/join');
  const education = card(page, 'Education');
  const sheet = page.getByRole('dialog', { name: 'Leave Education?' });

  await education.click();
  await page.getByRole('button', { name: 'Stay in tribe' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(education).toBeFocused();

  await education.click();
  await page.keyboard.press('Escape');
  await expect(sheet).toHaveCount(0);

  await education.click();
  await expect(sheet).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(sheet).toHaveCount(0);
  await expect(education).toHaveAttribute('aria-pressed', 'true');

  await education.click();
  await page.getByRole('button', { name: 'Leave tribe' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(education).toHaveAttribute('aria-pressed', 'false');
  await page.goto('/');
  await expect(cards(page)).toHaveCount(3);
  await expect(education).toHaveCount(0);
});

test('simulated states: loading, error, empty, failed save', async ({ page }) => {
  await page.goto('/?state=loading');
  await expect(page.getByRole('list')).toHaveAttribute('aria-busy', 'true');

  await page.goto('/?state=error');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('alert')).toContainText("Couldn't load tribes");

  await page.goto('/?state=empty');
  await expect(cards(page)).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Add tribe' })).toBeVisible();

  await page.goto('/join?state=save-error');
  await card(page, 'Sports').click();
  await page.getByRole('button', { name: 'Join tribe' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't join Sports");
  await expect(card(page, 'Sports')).toHaveAttribute('aria-pressed', 'false');
  await card(page, 'Education').click();
  await page.getByRole('button', { name: 'Leave tribe' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't leave Education");
  await expect(card(page, 'Education')).toHaveAttribute('aria-pressed', 'true');
});

test('unknown URLs return to the Tribe screen', async ({ page }) => {
  await page.goto('/nowhere');
  await expect(page).toHaveURL('/');
});

for (const [width, height, home, join] of [[320, 568, 2, 2], [402, 874, 2, 2], [768, 1024, 3, 3], [1440, 900, 3, 4], [2560, 1440, 3, 4]]) {
  test(`fits ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const [url, count, columns] of [['/', 4, home], ['/join', 16, join]] as const) {
      await page.goto(url);
      await expect(page.getByRole('list')).toHaveAttribute('aria-busy', 'false');
      await expect(cards(page)).toHaveCount(count);
      const tops = await cards(page).evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
      expect(tops.filter((top) => top === tops[0])).toHaveLength(columns);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test('is installable and works offline', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  const session = await context.newCDPSession(page);
  const { installabilityErrors } = await session.send('Page.getInstallabilityErrors');
  // Playwright contexts are always incognito, the only acceptable complaint.
  expect(installabilityErrors.map((e) => e.errorId).filter((id) => id !== 'in-incognito')).toEqual([]);

  await context.setOffline(true);
  await page.reload();
  await page.getByRole('link', { name: 'Add tribe' }).click();
  await expect(cards(page)).toHaveCount(16);
  await expect.poll(() => imagesLoaded(page)).toBe(true);
});

test('headers stay in view while scrolling, and phone text is readable and fits', async ({ page }) => {
  for (const width of [320, 360, 375, 390, 402, 430]) {
    await page.setViewportSize({ width, height: 700 });
    for (const [url, pinned] of [['/', []], ['/join', ['Join tribe', 'Discover more communities']], ['/tribes/education', ['Education']], ['/tribes/education?tab=requests', ['Education']]] as const) {
      await page.goto(url);
      await expect(page.locator('main img').nth(3)).toBeVisible();
      await expect(page.locator('main [aria-busy=true]')).toHaveCount(0);
      const problems = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('main *')].flatMap((el) => {
          const own = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim());
          if (!own) return [];
          const small = parseFloat(getComputedStyle(el).fontSize) < 11;
          const box = el.closest('li')?.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(el);
          const wide = box && range.getBoundingClientRect().right > box.right - 6;
          return small || wide ? [`${small ? 'small' : 'wide'}: ${el.textContent}`] : [];
        }),
      );
      expect(problems, `${width} ${url}`).toEqual([]);
      await page.evaluate(() => window.scrollTo(0, 400));
      for (const name of pinned) {
        await expect(page.getByRole('heading', { name })).toBeInViewport({ ratio: 1 });
      }
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/pin-${width}-${url.replace(/\W/g, '')}.png` });
    }
  }
  await page.goto('/join');
  await expect(page.getByRole('list')).toHaveAttribute('aria-busy', 'false');
  const counts = await page.getByRole('list').locator('[class*=meta]').allTextContents();
  expect(new Set(counts.map((text) => text.match(/^[\d.k]+/)![0])).size).toBe(16);
  expect(new Set(counts.map((text) => text.match(/Clans?([\d.k]+)/)![1])).size).toBe(16);
});
