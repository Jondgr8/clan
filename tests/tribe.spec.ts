import { expect, test, type Page } from '@playwright/test';

const cards = (page: Page) => page.getByRole('list', { name: 'Tribes' }).getByRole('listitem');
const input = (page: Page) => page.getByRole('textbox', { name: 'Tribe name' });

async function addTribe(page: Page, name: string) {
  await page.getByRole('button', { name: 'Add tribe' }).click();
  await input(page).fill(name);
  await input(page).press('Enter');
}

test('shows the five supplied tribes and the add tile', async ({ page }) => {
  await page.goto('/');
  for (const name of ['Education', 'Government', 'Transportation & Logistics', 'Faith based & Non-profit', 'Real Estate', 'Add tribe']) {
    await expect(page.getByRole('button', { name })).toBeVisible();
  }
  await expect(page.getByText('12 Clans')).toHaveCount(5);
  const loaded = await page.locator('img').evaluateAll((els) => els.every((el) => (el as HTMLImageElement).naturalWidth > 0));
  expect(loaded).toBe(true);
});

test('a card responds when tapped', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Transportation' }).click();
  await expect(page.getByRole('status')).toHaveText('Transportation & Logistics is coming soon');
});

test('adds a tribe, keeps it after reload, and undoes', async ({ page }) => {
  await page.goto('/');
  await addTribe(page, '  Health   Care ');
  await expect(page.getByRole('button', { name: /Health Care.*0 Clans.*1 Member$/ })).toBeVisible();
  await page.reload();
  await expect(cards(page).filter({ hasText: 'Health Care' })).toBeVisible();

  await addTribe(page, 'Sports');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(cards(page).filter({ hasText: 'Sports' })).toHaveCount(0);
  await page.reload();
  await expect(cards(page).filter({ hasText: 'Health Care' })).toBeVisible();
  await expect(cards(page).filter({ hasText: 'Sports' })).toHaveCount(0);
});

test('validates the name and can be cancelled', async ({ page }) => {
  await page.goto('/');
  await addTribe(page, ' ');
  await expect(page.getByRole('alert')).toHaveText('Enter a tribe name');
  await input(page).fill('real estate');
  await page.getByRole('button', { name: 'Add tribe' }).click();
  await expect(page.getByRole('alert')).toHaveText('That tribe already exists');
  await input(page).press('Escape');
  await expect(input(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Add tribe' })).toBeFocused();
});

test('simulated states: loading, error, empty, failed save', async ({ page }) => {
  await page.goto('/?state=loading');
  await expect(page.getByRole('list', { name: 'Tribes' })).toHaveAttribute('aria-busy', 'true');

  await page.goto('/?state=error');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('alert')).toContainText("Couldn't load tribes");

  await page.goto('/?state=empty');
  await expect(cards(page)).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Add tribe' })).toBeVisible();

  await page.goto('/?state=save-error');
  await addTribe(page, 'Sports');
  await expect(page.getByRole('alert')).toHaveText("Couldn't add. Try again");
  await expect(input(page)).toHaveValue('Sports');
});

test('unknown URLs return to the Tribe screen', async ({ page }) => {
  await page.goto('/nowhere');
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: 'Tribe' })).toBeVisible();
});

for (const [width, height, columns] of [[320, 568, 2], [402, 874, 2], [768, 1024, 3], [1440, 900, 3], [2560, 1440, 3]]) {
  test(`fits ${width}x${height} in ${columns} columns`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(cards(page)).toHaveCount(6);
    const tops = await cards(page).evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    expect(tops.filter((top) => top === tops[0])).toHaveLength(columns);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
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
  await expect(page.getByRole('button', { name: 'Education' })).toBeVisible();
  const loaded = await page.locator('img').evaluateAll((els) => els.every((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0));
  expect(loaded).toBe(true);
});
