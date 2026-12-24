import { expect, test, type Page } from '@playwright/test';

const clanList = (page: Page) => page.getByRole('list', { name: 'Clans' });
const clan = (page: Page, name: string) => clanList(page).getByRole('button', { name });
const names = (page: Page) => clanList(page).getByRole('button').evaluateAll((els) => els.map((el) => el.querySelector('[class*=name]')!.textContent));

test('tapping a clan pops up the join sheet; an open clan is joined at once', async ({ page }) => {
  await page.goto('/tribes/education');
  const sheet = page.getByRole('dialog', { name: 'Join Education Leaders' });
  await clan(page, 'Education Leaders').click();
  await sheet.getByRole('button', { name: 'Cancel' }).click();
  await expect(sheet).toHaveCount(0);

  await clan(page, 'Education Leaders').click();
  await sheet.getByRole('button', { name: 'Join clan' }).click();
  await expect(page.getByRole('status')).toHaveText('Joined Education Leaders');
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(clanList(page).getByRole('listitem')).toHaveCount(2);
  await page.reload();
  await clan(page, 'Education Leaders').click();
  await expect(page.getByText('Rules of engagement:')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByRole('tab', { name: 'My Clans' })).toHaveAttribute('aria-selected', 'true');
});

test('a private clan gets a request, which can be cancelled', async ({ page }) => {
  await page.goto('/tribes/education');
  await clan(page, 'Edtech Africa').click();
  await page.getByRole('dialog').getByRole('button', { name: 'Request to join' }).click();
  await expect(page.getByRole('status')).toHaveText('Request sent to Edtech Africa');
  await page.getByRole('tab', { name: 'Join requests' }).click();
  await expect(clanList(page).getByRole('listitem')).toHaveCount(4);
  await clan(page, 'Edtech Africa').click();
  await expect(page.getByRole('button', { name: 'Request pending' })).toBeDisabled();
  await page.getByRole('button', { name: 'Cancel request' }).click();
  await page.getByRole('button', { name: 'Request to join' }).click();
  await expect(page.getByRole('dialog', { name: 'Join Edtech Africa' })).toBeVisible();
});

test('a rejected request shows why and cannot be repeated', async ({ page }) => {
  await page.goto('/tribes/education?tab=requests');
  await clan(page, 'University Students').click();
  await expect(page.getByText("We're currently keeping the Clan limited")).toBeVisible();
  await expect(page.getByRole('button', { name: 'Request to join' })).toBeDisabled();
});

test('a failed join changes nothing', async ({ page }) => {
  await page.goto('/tribes/education?state=save-error');
  await clan(page, 'Teachers Hub').click();
  await page.getByRole('button', { name: 'Join clan' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't join Teachers Hub");
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(clanList(page).getByRole('listitem')).toHaveCount(1);
});

test('every filter chip works', async ({ page }) => {
  await page.goto('/tribes/education');
  await expect(clanList(page).getByRole('button')).toHaveCount(6);
  const seen = new Set<string>();
  for (const label of ['Newly Added', 'Trending Clans', 'Most Popular', 'Growing Fast', 'Most Active', 'Premium Clans', 'Free to Join', 'Private Clans']) {
    const chip = page.getByRole('button', { name: label });
    await chip.click();
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    seen.add((await names(page)).join());
  }
  expect(seen.size).toBe(8);
});

test('the switcher moves between tribes and joins new ones', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Education' }).click();
  await page.getByRole('heading', { name: 'Education' }).getByRole('button').click();
  await page.getByRole('dialog').getByRole('button', { name: 'FMCG' }).click();
  await expect(page).toHaveURL('/tribes/fmcg');
  await page.getByRole('heading', { name: 'FMCG' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Join Sports' }).click();
  await page.getByRole('dialog', { name: 'Join Sports' }).getByRole('button', { name: 'Join tribe' }).click();
  await expect(page).toHaveURL('/tribes/sports');
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(page.getByRole('heading', { name: 'No Clans here yet' })).toBeVisible();
  await page.getByRole('button', { name: 'Leave tribe' }).click();
  await page.getByRole('dialog', { name: 'Leave Sports?' }).getByRole('button', { name: 'Leave tribe' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('button', { name: 'Sports' })).toHaveCount(0);
});

test('tribes and clans you have not joined lead home', async ({ page }) => {
  for (const url of ['/tribes/sports', '/tribes/sports/chat', '/clans/sports-1', '/tribes/nope', '/clans/nope']) {
    await page.goto(url);
    await expect(page).toHaveURL('/');
  }
});

test('general chat: react and post', async ({ page }) => {
  await page.goto('/tribes/education');
  await page.getByRole('link', { name: 'Join the general chat' }).click();
  const posts = page.getByRole('list', { name: 'Posts' }).getByRole('listitem');
  await expect(posts).toHaveCount(5);
  await posts.first().getByRole('button', { name: 'Like, 328 likes' }).click();
  await posts.first().getByRole('button', { name: 'Save post' }).click();
  await page.getByRole('button', { name: 'New post' }).click();
  await page.keyboard.type('Hello everyone');
  await page.keyboard.press('Enter');
  await expect(posts).toHaveCount(6);
  await page.getByLabel('Add a photo').setInputFiles('public/icon-192.png');
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  await expect(posts).toHaveCount(7);
  await page.reload();
  await expect(posts).toHaveCount(7);
  await expect(posts.nth(1)).toContainText('Hello everyone');
  await expect(posts.nth(2).getByRole('button', { name: 'Like, 329 likes' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/tribes/education');
});

test('simulated loading and error', async ({ page }) => {
  await page.goto('/tribes/education?state=error');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.goto('/tribes/education?state=loading');
  await expect(page.locator('[aria-busy=true]').first()).toBeAttached();
});

for (const [width, height] of [[320, 568], [402, 874], [768, 1024], [1440, 900], [2560, 1440]]) {
  test(`tribe, clan and chat fit ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const url of ['/tribes/education', '/tribes/healthcare', '/tribes/education?tab=requests', '/clans/education-2', '/clans/education-4', '/clans/education-5', '/tribes/healthcare/chat']) {
      await page.goto(url);
      await expect(page.locator('main:not([aria-busy=true]) img').first()).toBeVisible();
      await page.waitForTimeout(500);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(width);
    }
  });
}
