import { expect, test, type Page } from '@playwright/test';

const clanList = (page: Page) => page.getByRole('list', { name: 'Clans' });
const clan = (page: Page, name: string) => clanList(page).getByRole('button', { name });

test.use({ storageState: { cookies: [], origins: [] } });

test('Government comes first and holds only the Ndiritu clan, open to join', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/join');
  await expect(page.getByRole('list').getByRole('button').first()).toContainText('Government');
  await page.goto('/');
  await expect(page.getByRole('list', { name: 'Your tribes' }).getByRole('button')).toHaveText([/^Government/, /^Faith based/, /^Real Estate/]);
  const first = page.getByRole('list', { name: 'Your tribes' }).getByRole('button').first();
  await expect(first).toContainText('Government');
  await expect(first).toContainText('1 Clan');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nd-home.png` });
  await first.click();
  await expect(clanList(page).getByRole('button')).toHaveCount(1);
  await page.getByRole('button', { name: 'Premium Clans' }).click();
  await expect(page.getByText('No Clans match this filter')).toBeVisible();
  await page.getByRole('button', { name: 'Newly Added' }).click();
  await expect(clanList(page).getByRole('button')).toHaveText(/Niko na Ndiritu/);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nd-1.png` });
  await clan(page, 'Niko na Ndiritu').click();
  await page.getByRole('button', { name: 'Join clan' }).click();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nd-0.png` });
  await page.getByRole('button', { name: 'Explore the Clan' }).click();
  await expect(page.getByText('www.teamndiritumuriithi.co.ke')).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nd-2.png` });
});
