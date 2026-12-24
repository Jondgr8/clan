import { expect, test, type Page } from '@playwright/test';

const clanList = (page: Page) => page.getByRole('list', { name: 'Clans' });
const clan = (page: Page, name: string) => clanList(page).getByRole('button', { name });
const names = (page: Page) => clanList(page).getByRole('button').evaluateAll((els) => els.map((el) => el.querySelector('[class*=name]')!.textContent));

test('tapping a clan pops up the join sheet; an open clan is joined at once', async ({ page }) => {
  await page.goto('/tribes/education');
  const sheet = page.getByRole('dialog', { name: 'Join Nairobi Teachers’ Lounge' });
  await clan(page, 'Nairobi Teachers’ Lounge').click();
  await sheet.getByRole('button', { name: 'Cancel' }).click();
  await expect(sheet).toHaveCount(0);

  await clan(page, 'Nairobi Teachers’ Lounge').click();
  await sheet.getByRole('button', { name: 'Join clan' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome to the Clan' })).toBeFocused();
  await page.getByRole('button', { name: 'Explore the Clan' }).click();
  await expect(page.getByRole('heading', { name: 'Nairobi Teachers’ Lounge' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/tribes/education');
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(clanList(page).getByRole('listitem')).toHaveCount(2);
  await page.reload();
  await clan(page, 'Nairobi Teachers’ Lounge').click();
  await expect(page.getByText('0 topics created')).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('tab', { name: 'My Clans' })).toHaveAttribute('aria-selected', 'true');
});

test('inside a clan: every tab is empty in its own words, and every button works', async ({ page }) => {
  await page.goto('/clans/education-2');
  const panel = page.getByRole('tabpanel');
  for (const [tab, text] of [
    ['Topics', 'Topics about projects, portfolios and senior school choices will show up here.'],
    ['Gallery', 'Shared project ideas and portfolio samples will show up here.'],
    ['Store', 'Craft supplies and learning materials from the Clan will show up here.'],
    ['Streams', 'Live and recorded parent talks will show up here.'],
  ]) {
    await page.getByRole('tab', { name: tab }).click();
    await expect(panel).toContainText(text);
  }
  await page.getByRole('button', { name: '3,462 Clan members' }).click();
  await expect(panel).toContainText('Caroline Wambui');
  await expect(panel).toContainText('and 3,459 more members');

  await page.getByRole('link', { name: 'Chats' }).click();
  await expect(page.getByText('Connect with your Clan')).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Events' }).click();
  await expect(page.getByText('There are no upcoming events')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'About Clan' }).click();
  await expect(page.getByText('Rules of engagement:')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Report Clan' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Report clan' }).click();
  await expect(page.getByRole('status')).toHaveText('Reported CBE Parents Circle');

  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Leave clan' }).click();
  await page.getByRole('button', { name: 'Stay in clan' }).click();
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Leave clan' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Leave clan' }).click();
  await expect(page).toHaveURL('/tribes/education');
  await expect(page.getByRole('status')).toHaveText('Left CBE Parents Circle');
  // The inside is for members only
  for (const inside of ['welcome', 'chats', 'about']) {
    await page.goto(`/clans/education-2/${inside}`);
    await expect(page).toHaveURL('/clans/education-2');
  }
  await expect(page.getByRole('button', { name: 'Request to join' })).toBeVisible();
});

test('a private clan gets a request, which can be cancelled', async ({ page }) => {
  await page.goto('/tribes/education');
  await clan(page, 'Lagos EdTech Founders').click();
  await page.getByRole('dialog').getByRole('button', { name: 'Request to join' }).click();
  await expect(page.getByRole('status')).toHaveText('Request sent to Lagos EdTech Founders');
  await page.getByRole('tab', { name: 'Join requests' }).click();
  await expect(clanList(page).getByRole('listitem')).toHaveCount(4);
  await clan(page, 'Lagos EdTech Founders').click();
  await expect(page.getByRole('button', { name: 'Request pending' })).toBeDisabled();
  await page.getByRole('button', { name: 'Cancel request' }).click();
  await page.getByRole('button', { name: 'Request to join' }).click();
  await expect(page.getByRole('dialog', { name: 'Join Lagos EdTech Founders' })).toBeVisible();
});

test('a rejected request shows why and cannot be repeated', async ({ page }) => {
  await page.goto('/tribes/education?tab=requests');
  await clan(page, 'Headteachers Roundtable').click();
  await expect(page.getByText("We’re keeping this Clan to serving headteachers")).toBeVisible();
  await expect(page.getByRole('button', { name: 'Request to join' })).toBeDisabled();
});

test('a failed join changes nothing', async ({ page }) => {
  await page.goto('/tribes/education?state=save-error');
  await clan(page, 'KCSE Revision Squad').click();
  await page.getByRole('button', { name: 'Join clan' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't join KCSE Revision Squad");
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
  await page.getByRole('dialog').getByRole('button', { name: 'Faith based & Non-profit' }).click();
  await expect(page).toHaveURL('/tribes/faith');
  await page.getByRole('heading', { name: 'Faith based & Non-profit' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Join Sports' }).click();
  await page.getByRole('dialog', { name: 'Join Sports' }).getByRole('button', { name: 'Join tribe' }).click();
  await expect(page).toHaveURL('/tribes/sports');
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(page.getByRole('heading', { name: 'You haven’t joined any Clans yet' })).toBeVisible();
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
  await expect(posts.first().getByRole('button', { name: /^Like, / })).toBeVisible();
  const count = await posts.count();
  expect(count).toBeGreaterThan(7);
  const like = posts.first().getByRole('button', { name: /^Like, / });
  const likes = Number((await like.getAttribute('aria-label'))!.match(/\d+/)![0]);
  await like.click();
  await posts.first().getByRole('button', { name: 'Save post' }).click();
  await page.getByRole('button', { name: 'New post' }).click();
  await page.keyboard.type('Hello everyone');
  await page.keyboard.press('Enter');
  await expect(posts).toHaveCount(count + 1);
  await page.getByLabel('Add a photo').setInputFiles('public/icon-192.png');
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  await expect(posts).toHaveCount(count + 2);
  await page.reload();
  await expect(posts).toHaveCount(count + 2);
  await expect(posts.nth(1)).toContainText('Hello everyone');
  await expect(posts.nth(2).getByRole('button', { name: `Like, ${likes + 1} likes` })).toHaveAttribute('aria-pressed', 'true');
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
    for (const url of ['/tribes/education', '/tribes/government', '/tribes/faith', '/tribes/education?tab=requests', '/clans/education-2', '/clans/education-4', '/clans/education-5', '/clans/education-2?tab=members', '/clans/education-2/about', '/clans/education-2/chats', '/clans/education-2/welcome', '/tribes/government/chat', '/tribes/faith/chat']) {
      await page.goto(url);
      await expect(page.locator('main:not([aria-busy=true]) :is(img, h2)').first()).toBeVisible();
      await page.waitForTimeout(500);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(width);
    }
  });
}

test('every tribe has its own clans, people and pictures', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 402, height: 874 });
  const ids = ['education', 'government', 'energy', 'faith', 'real-estate', 'healthcare', 'arts', 'banking', 'sports', 'agriculture', 'tech', 'fmcg', 'hospitality', 'food', 'professional', 'domestic'];
  await page.addInitScript((all) => localStorage.setItem('tribe:v1:joined-tribes', JSON.stringify(all)), ids);
  const clanNames: string[] = [];
  const pictures: string[] = [];
  const people: string[] = [];
  for (const id of ids) {
    await page.goto(`/tribes/${id}`);
    await expect(clanList(page).getByRole('button')).toHaveCount(id === 'government' ? 1 : 6);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${id}.png` });
    clanNames.push(...((await names(page)) as string[]));
    pictures.push(...(await clanList(page).locator('img').evaluateAll((els) => els.map((el) => (el as HTMLImageElement).src))));
    const orders = new Set<string>();
    for (const label of ['Newly Added', 'Trending Clans', 'Most Popular', 'Growing Fast', 'Most Active']) {
      await page.getByRole('button', { name: label }).click();
      orders.add((await names(page)).join());
    }
    expect(orders.size, id).toBe(id === 'government' ? 1 : 5);
    await page.goto(`/tribes/${id}/chat`);
    const posts = page.getByRole('list', { name: 'Posts' }).getByRole('listitem');
    if (id === 'government') {
      await expect(page.getByText('No posts here yet')).toBeVisible();
      continue;
    }
    await expect(posts.first().getByRole('button', { name: /^Like, / })).toBeVisible();
    expect(await posts.count(), id).toBeGreaterThan(6);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${id}-chat.png` });
    people.push(...(await posts.evaluateAll((els) => els.map((el) => el.querySelector('img')!.src))));
  }
  for (const list of [clanNames, pictures, people]) expect(new Set(list).size).toBe(list.length);
  expect(clanNames.length).toBe(91);
});
