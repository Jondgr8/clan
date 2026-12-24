import { expect, test, type Page } from '@playwright/test';

const next = (page: Page) => page.getByRole('button', { name: 'Next' });
const title = (page: Page, name: string) => page.getByRole('heading', { name, level: 1 });

async function start(page: Page, query = '') {
  await page.goto(`/tribes/education/create${query}`);
  const terms = page.getByRole('dialog', { name: 'Review terms to continue' });
  await terms.getByRole('checkbox').check();
  await terms.getByRole('button', { name: 'Continue' }).click();
  await expect(terms).toHaveCount(0);
}

async function toReview(page: Page) {
  await next(page).click();
  await page.getByLabel('Clan name').fill('Lagos Tutors');
  await page.getByLabel('Clan description').fill('Tutors helping each other teach better.');
  await next(page).click();
  await next(page).click();
  await page.getByLabel('Rule 1').fill('Be kind.');
  await next(page).click();
  await expect(title(page, 'Review your Clan')).toBeVisible();
}

// These run past 20 seconds, so close Trivia whenever it interrupts.
test.beforeEach(async ({ page }) => {
  const close = page.getByRole('button', { name: 'Close trivia' });
  await page.addLocatorHandler(close, () => close.click());
});

test('a premium clan, from the button to its own page and approval', async ({ page }) => {
  await page.clock.install();
  await page.goto('/tribes/education');
  await page.getByRole('button', { name: 'Create clan' }).click();
  const terms = page.getByRole('dialog', { name: 'Review terms to continue' });
  await expect(terms.getByRole('button', { name: 'Continue' })).toBeDisabled();
  await terms.getByRole('button', { name: 'Privacy Policy' }).click();
  await expect(terms.getByRole('status')).toHaveText("The Privacy Policy isn't published yet.");
  await terms.getByRole('checkbox').check();
  await terms.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('radio', { name: 'Premium' }).check();
  await page.getByRole('switch', { name: 'Private' }).check();
  await page.getByRole('switch', { name: 'Adult content' }).check();
  await next(page).click();

  await page.getByLabel('Add a cover photo').setInputFiles('public/icon-512.png');
  await page.getByLabel('Add a Clan picture').setInputFiles('public/icon-192.png');
  await page.getByLabel('Clan name').fill('Lagos Tutors');
  await page.getByLabel('Clan description').fill('Tutors helping each other teach better.');
  await expect(next(page)).toBeDisabled();
  await page.getByRole('button', { name: 'Contribution' }).click();
  const amount = page.getByLabel('Set membership fee');
  await amount.fill('2.5');
  await page.getByRole('button', { name: 'Enter the fee in naira' }).click();
  await expect(amount).toHaveValue('500');
  await amount.pressSequentially('x');
  await expect(amount).toHaveValue('500');
  await next(page).click();

  await page.getByLabel('Add a video').setInputFiles('public/icon-192.png');
  await expect(page.getByRole('status')).toHaveText('Please choose an MP4 or MOV video');
  await page.getByLabel('Add a video').setInputFiles('tests/fixtures/intro.mp4');
  await expect(page.getByText('intro.mp4')).toBeVisible();
  await page.getByLabel('Video description').fill('Meet the team.');
  await next(page).click();

  await expect(next(page)).toBeDisabled();
  await page.getByLabel('Rule 1').fill('Be kind.');
  await page.getByRole('button', { name: '+ Add another rule' }).click();
  await page.keyboard.type('No spam.');
  await page.getByRole('button', { name: 'More strikes' }).click();
  await next(page).click();

  const main = page.getByRole('main');
  for (const text of ['Premium, Private', '18+', 'Education', 'Lagos Tutors', 'Contribution · ₦500 / month', 'Meet the team.', 'No spam.', '4 strikes']) {
    await expect(main).toContainText(text);
  }
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(title(page, 'Request submitted')).toBeVisible();
  await page.getByRole('button', { name: 'Done' }).click();

  // The chief's view: under review, then live for everyone.
  await expect(page).toHaveURL('/tribes/education?tab=mine');
  const tribe = page.getByRole('button', { name: 'Education' });
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/tribes/education');
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(tribe).toContainText('48 Clans');
  await tribe.click();
  await page.getByRole('tab', { name: 'My Clans' }).click();
  const card = page.getByRole('list', { name: 'Clans' }).getByRole('button', { name: 'Lagos Tutors' });
  await expect(card).toContainText('Pending Review');
  await page.getByRole('tab', { name: 'All Clans' }).click();
  await expect(card).toHaveCount(0);
  await page.clock.fastForward(61_000);
  await expect(card).toContainText('1 member');
  await page.getByRole('tab', { name: 'My Clans' }).click();
  await expect(card).toContainText('Your Clan has been approved and is now live.');

  await page.reload();
  await card.click();
  await expect(main).toContainText('Topics started in Lagos Tutors will show up here.');
  await page.getByRole('button', { name: 'More' }).click();
  await expect(page.getByRole('button', { name: 'Leave clan' })).toHaveCount(0);
  await page.getByRole('button', { name: 'About Clan' }).click();
  for (const text of ['Clan Chief: You', 'Contribution · ₦500 / month', '4 strikes', 'No spam.', 'Meet the team.']) {
    await expect(main).toContainText(text);
  }
  await expect.poll(() => page.locator('video').evaluate((video: HTMLVideoElement) => video.videoWidth)).toBe(160);
  await expect(page.getByRole('button', { name: /join|subscribe/i })).toHaveCount(0);
  await page.goto('/');
  await expect(tribe).toContainText('49 Clans');
});

test('a free clan has no fee; editing from the review comes back to it', async ({ page }) => {
  await start(page);
  await next(page).click();
  await expect(page.getByText('Customize membership fee')).toHaveCount(0);
  await page.getByRole('button', { name: 'Back' }).click();
  await toReview(page);

  await page.getByRole('button', { name: 'Edit Welcome video' }).click();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(title(page, 'Review your Clan')).toBeVisible();

  // Switching to Premium needs a fee before the review can be reached again.
  await page.getByRole('button', { name: 'Edit Clan details' }).click();
  await page.getByRole('radio', { name: 'Premium' }).check();
  await next(page).click();
  await page.getByRole('button', { name: 'Subscription' }).click();
  await next(page).click();
  await expect(page.getByRole('main')).toContainText('Subscription · ₦200 / month');
});

test("the browser's back button moves one step and keeps the draft", async ({ page }) => {
  await page.goto('/tribes/education');
  await page.getByRole('button', { name: 'Create clan' }).click();
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await toReview(page);
  for (const name of ['Rules of engagement', 'Upload introductory video', 'Set up your Clan']) {
    await page.goBack();
    await expect(title(page, name)).toBeVisible();
  }
  await expect(page.getByLabel('Clan name')).toHaveValue('Lagos Tutors');
  await page.goBack();
  await expect(title(page, 'What type of Clan do you want to create?')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/tribes/education');
});

test('a failed submission keeps the draft; refusing the terms leaves', async ({ page }) => {
  await start(page, '?state=save-error');
  await toReview(page);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't submit your Clan");
  await expect(page.getByRole('main')).toContainText('Lagos Tutors');

  await page.goto('/tribes/education/create');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL('/tribes/education');
});

for (const [width, height] of [[320, 568], [402, 874], [768, 1024], [1440, 900], [2560, 1440]]) {
  test(`create clan fits ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const shot = (name: string) => process.env.SHOTS && page.screenshot({ path: `${process.env.SHOTS}/${width}-${name}.png`, fullPage: true });
    await page.goto('/tribes/education/create');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.waitForTimeout(400);
    await shot('0');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Continue' }).click();
    await shot('1');
    await fits();
    await page.getByRole('radio', { name: 'Exclusive' }).check();
    await next(page).click();
    await shot('2');
    await fits();
    await page.getByLabel('Clan name').fill('An unusually long name for a Clan, really');
    await page.getByLabel('Clan description').fill('Averyveryverylongwordwithoutanyspacesatallinit '.repeat(4));
    await page.getByRole('button', { name: 'Support Fund' }).click();
    await next(page).click();
    await shot('3');
    await page.getByLabel('Add a video').setInputFiles('tests/fixtures/intro.mp4');
    await fits();
    await next(page).click();
    await shot('4');
    await fits();
    await page.getByLabel('Rule 1').fill('Be respectful to everyone.');
    await next(page).click();
    await page.waitForTimeout(300);
    await shot('5');
    await fits();
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(title(page, 'Request submitted')).toBeVisible();
    if (process.env.SHOTS) await page.waitForTimeout(4_000); // The popper goes off
    await shot('6');
    await fits();
    await page.getByRole('button', { name: 'Done' }).click();
    await page.waitForTimeout(300);
    await shot('7');
    await fits();
    await page.getByRole('list', { name: 'Clans' }).getByRole('button', { name: 'An unusually long' }).click();
    await page.waitForTimeout(300);
    await shot('8');
    await fits();
  });
}
