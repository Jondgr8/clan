import { expect, test, type Page } from '@playwright/test';
import { questions } from '../src/features/trivia/questions';

const SHOTS = process.env.SHOTS;
const trivia = (page: Page) => page.getByRole('dialog', { name: 'Trivia' });
const option = (page: Page, name: string) => trivia(page).getByRole('button', { name });
const submit = (page: Page) => trivia(page).getByRole('button', { name: 'Submit' });
const claim = (page: Page) => trivia(page).getByRole('button', { name: 'Claim reward' });
const close = (page: Page) => trivia(page).getByRole('button', { name: 'Close trivia' });
const timer = (page: Page) => trivia(page).getByRole('timer');

/** Lets React render between jumps, since each step's timer starts after a render. */
async function pass(page: Page, ms: number) {
  await page.clock.runFor(ms);
}

async function open(page: Page, path = '/') {
  await page.clock.install();
  await page.goto(path);
  await expect(page.getByRole('heading').first()).toBeVisible();
}

async function toQuestion(page: Page) {
  await pass(page, 30_000);
  await expect(trivia(page).getByAltText('Treasure chest')).toBeVisible();
  await pass(page, 1_900);
  await expect(trivia(page).getByAltText('Open treasure chest')).toBeVisible();
  await pass(page, 1_700);
  await expect(timer(page)).toBeVisible();
}

async function dismiss(page: Page) {
  await close(page).click();
  await pass(page, 300);
  await expect(trivia(page)).toHaveCount(0);
}

const setProgress = (page: Page, progress: number) =>
  page.addInitScript((value) => localStorage.setItem('tribe:v2:trivia-progress', String(value)), progress);

test('appears after 30 seconds, and again 30 seconds after it is closed', async ({ page }) => {
  await open(page);
  await pass(page, 28_500);
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 1_500);
  await expect(trivia(page)).toBeVisible();
  await dismiss(page);

  await pass(page, 29_000);
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 1_000);
  await expect(trivia(page)).toBeVisible();
});

test('the countdown carries on across screens', async ({ page }) => {
  await open(page);
  await pass(page, 8_000);
  await page.getByRole('link', { name: 'Add tribe' }).click();
  await expect(page).toHaveURL('/join');
  await pass(page, 8_000);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/');
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 14_000);
  await expect(trivia(page)).toBeVisible();
});

test('never overlaps itself, and survives navigating underneath it', async ({ page }) => {
  await open(page);
  await page.getByRole('link', { name: 'Add tribe' }).click();
  await toQuestion(page);
  await option(page, 'A musician').click();
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect(option(page, 'A musician')).toHaveAttribute('aria-pressed', 'true');
  await submit(page).click();

  // Left open for three more intervals
  for (let i = 0; i < 6; i++) {
    await pass(page, 10_000);
    await expect(page.locator('dialog')).toHaveCount(1);
  }
  await expect(trivia(page).getByRole('heading', { name: 'Not this time!' })).toBeVisible();
});

test('waits while another dialog is open', async ({ page }) => {
  await open(page, '/join');
  await pass(page, 1_000);
  await page.getByRole('button', { name: 'Sports' }).click();
  await expect(page.getByRole('dialog', { name: 'Join Sports' })).toBeVisible();
  await pass(page, 30_000);
  await expect(trivia(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Cancel' }).click();
  await pass(page, 500);
  await expect(trivia(page)).toBeVisible();
});

test('time in a background tab does not count', async ({ page }) => {
  await open(page);
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  await pass(page, 10_000);
  await setHidden(true);
  await pass(page, 60_000);
  await setHidden(false);
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 18_000);
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 2_000);
  await expect(trivia(page)).toBeVisible();
});

test('an answer can be picked, changed, cleared and submitted', async ({ page }) => {
  await open(page);
  await toQuestion(page);
  await expect(trivia(page).getByRole('heading')).toHaveText(
    'Who is Ndiritu Muriithi?',
  );
  await expect(submit(page)).toBeDisabled();
  await option(page, 'A comedian').click();
  await option(page, 'A Kenyan politician and economist').click();
  await expect(trivia(page).locator('[aria-pressed=true]')).toHaveText(['CA Kenyan politician and economist']);
  await option(page, 'A Kenyan politician and economist').click();
  await expect(submit(page)).toBeDisabled();
  await option(page, 'A Kenyan politician and economist').click();
  await submit(page).click();

  await expect(trivia(page).getByRole('heading', { name: 'You nailed it' })).toBeVisible();
  await expect(trivia(page).getByText('250MB / 1GB')).toBeVisible();
  await expect(claim(page)).toBeDisabled();
  await dismiss(page);

  // The next one is a new question, and the progress is kept
  await toQuestion(page);
  await expect(trivia(page).getByRole('heading')).toHaveText('Which county was Muriithi Governor of?');
  await option(page, 'Nyeri').click();
  await submit(page).click();
  await expect(trivia(page).getByRole('heading', { name: 'Not this time!' })).toBeVisible();
  await expect(trivia(page).getByRole('progressbar')).toHaveAttribute('aria-valuenow', '25');
});

test('counts down 15 seconds, then marks what was picked', async ({ page }) => {
  await open(page);
  await toQuestion(page);
  await expect(timer(page)).toHaveAccessibleName('15 seconds left');
  await pass(page, 10_000);
  await expect(timer(page)).toHaveAccessibleName('5 seconds left');
  await pass(page, 5_200);
  await expect(trivia(page).getByRole('heading', { name: 'Not this time!' })).toBeVisible();
  await dismiss(page);

  await toQuestion(page);
  await option(page, 'Laikipia').click();
  await pass(page, 15_200);
  await expect(trivia(page).getByRole('heading', { name: 'You nailed it' })).toBeVisible();
});

const claimScreen = (page: Page) => page.getByRole('dialog', { name: 'Claim reward' });
const network = (page: Page, name: string) => claimScreen(page).getByRole('radio', { name });
const phone = (page: Page) => claimScreen(page).getByRole('textbox', { name: 'Phone Number' });
const proceed = (page: Page) => claimScreen(page).getByRole('button', { name: 'Continue' });
const saved = (page: Page) => page.evaluate(() => localStorage.getItem('tribe:v2:trivia-progress'));

/** Opens the claim screen with a full bar. */
async function toClaim(page: Page, path = '/') {
  await setProgress(page, 4);
  await open(page, path);
  await toQuestion(page);
  await option(page, 'A musician').click();
  await submit(page).click();
  await pass(page, 1_000);
  await claim(page).click();
  await pass(page, 300);
  await expect(trivia(page)).toHaveCount(0);
  await expect(claimScreen(page).getByRole('heading', { name: '1GB unlocked' })).toBeVisible();
}

test('a full bar is sent to a Kenyan number, which starts a new one', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('tribe:v2:trivia-progress', '3'));
  await expect(page.getByRole('heading').first()).toBeVisible();
  await toQuestion(page);
  await option(page, 'A Kenyan politician and economist').click();
  await submit(page).click();
  await expect(trivia(page).getByText('1GB / 1GB')).toBeVisible();
  await claim(page).click();
  await pass(page, 300);

  await expect(proceed(page)).toBeDisabled();
  await network(page, 'Safaricom').check();
  await expect(proceed(page)).toBeDisabled();
  await phone(page).fill('+254 712 345 678');
  // Trivia never comes up over it
  await pass(page, 40_000);
  await expect(page.locator('dialog')).toHaveCount(1);
  await proceed(page).click();
  await pass(page, 400);

  await expect(claimScreen(page).getByRole('heading', { name: 'Reward Claimed!' })).toBeVisible();
  await expect(claimScreen(page).getByText('Your 1GB data is on the way')).toBeVisible();
  expect(await saved(page)).toBe('0');
  // Confetti fills the page, then clears away
  await pass(page, 1_000);
  const corners = await claimScreen(page).locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
    const [w, h] = [canvas.width >> 2, canvas.height >> 2];
    return [[0, 0], [3 * w, 0], [0, 3 * h], [3 * w, 3 * h]].map(([x, y]) =>
      canvas.getContext('2d')!.getImageData(x, y, w, h).data.some((value) => value > 0),
    );
  });
  expect(corners).toEqual([true, true, true, true]);
  await pass(page, 3_000);
  await expect(claimScreen(page).locator('canvas')).toHaveCount(0);
  await claimScreen(page).getByRole('button', { name: 'View details' }).click();
  await expect(claimScreen(page).getByText('Safaricom')).toBeVisible();
  await expect(claimScreen(page).getByText('0712 345 678')).toBeVisible();
  await claimScreen(page).getByRole('button', { name: 'Hide details' }).click();
  await expect(claimScreen(page).getByText('Safaricom')).toHaveCount(0);
  await claimScreen(page).getByRole('button', { name: 'Done' }).click();
  await expect(claimScreen(page)).toHaveCount(0);

  await pass(page, 29_000);
  await expect(trivia(page)).toHaveCount(0);
  await pass(page, 1_000);
  await expect(trivia(page)).toBeVisible();
});

test('only Kenyan mobile numbers are accepted', async ({ page }) => {
  await toClaim(page);
  await network(page, 'Airtel').check();
  for (const wrong of ['08023456789', '0812345678', '071234567', '+234 802 345 6789', 'abc']) {
    await phone(page).fill(wrong);
    await phone(page).blur();
    await expect(claimScreen(page).getByRole('alert')).toHaveText(/Kenyan mobile number/);
    await expect(proceed(page)).toBeDisabled();
  }
  for (const right of ['0712345678', '0110 345 678', '254712345678', '+254-712-345678', '712345678']) {
    await phone(page).fill(right);
    await phone(page).blur();
    await expect(claimScreen(page).getByRole('alert')).toHaveCount(0);
    await expect(proceed(page)).toBeEnabled();
  }
});

test('a failed claim, or closing it, keeps the reward', async ({ page }) => {
  await toClaim(page, '/?state=save-error');
  await network(page, 'Telkom').check();
  await phone(page).fill('0772345678');
  await phone(page).press('Enter');
  await pass(page, 400);
  await expect(claimScreen(page).getByRole('alert')).toHaveText(/still yours/);
  await expect(phone(page)).toHaveValue('0772345678');
  await expect(proceed(page)).toBeEnabled();
  await claimScreen(page).getByRole('button', { name: 'Close' }).click();
  await expect(claimScreen(page)).toHaveCount(0);
  expect(await saved(page)).toBe('4');
});

test('Escape closes it, keeps what was typed and returns focus', async ({ page }) => {
  await open(page, '/tribes/faith/chat');
  await pass(page, 1_000);
  const box = page.getByRole('textbox').first();
  await box.fill('Half a thought');
  await toQuestion(page);
  await page.keyboard.press('Escape');
  await pass(page, 300);
  await expect(trivia(page)).toHaveCount(0);
  await expect(box).toHaveValue('Half a thought');
  await expect(box).toBeFocused();
});

const confetti = (page: Page) => trivia(page).locator('canvas');
const mark = (page: Page, name: string) => trivia(page).getByRole('img', { name });

test('a right answer is marked, celebrated and shows what it earned', async ({ page }) => {
  await setProgress(page, 1);
  await open(page);
  await toQuestion(page);
  await option(page, 'A Kenyan politician and economist').click();
  await submit(page).click();
  await expect(option(page, 'A Kenyan politician and economist').getByRole('img', { name: 'Correct answer' })).toBeVisible();
  await expect(mark(page, 'Wrong answer')).toHaveCount(0);
  await expect(confetti(page)).toHaveCount(0);

  await pass(page, 1_000);
  await expect(confetti(page)).toBeVisible();
  await expect(trivia(page).getByText('50 leaderboard points')).toBeVisible();
  await pass(page, 1_500);
  await expect(trivia(page).getByText('500MB / 1GB')).toBeVisible();
  // One burst, then gone, with nothing left running
  await pass(page, 1_500);
  await expect(confetti(page)).toHaveCount(0);
});

test('a wrong answer is marked, with no confetti and no reward', async ({ page }) => {
  await setProgress(page, 1);
  await open(page);
  await toQuestion(page);
  await option(page, 'A comedian').click();
  await submit(page).click();
  await expect(option(page, 'A comedian').getByRole('img', { name: 'Wrong answer' })).toBeVisible();
  await expect(option(page, 'A Kenyan politician and economist').getByRole('img', { name: 'Correct answer' })).toBeVisible();

  // Marked answers are final: nothing can be changed or sent twice
  await option(page, 'A Kenyan politician and economist').click({ force: true });
  await expect(option(page, 'A comedian')).toHaveAttribute('aria-pressed', 'true');
  await submit(page).click({ force: true });

  await pass(page, 1_000);
  await expect(trivia(page).getByRole('heading', { name: 'Not this time!' })).toBeVisible();
  await expect(confetti(page)).toHaveCount(0);
  await expect(trivia(page).getByText('leaderboard points')).toHaveCount(0);
  await expect(trivia(page).getByText('250MB / 1GB')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('tribe:v2:trivia-progress'))).toBe('1');
});

test('closing while an answer is marked keeps what it earned', async ({ page }) => {
  await open(page);
  await toQuestion(page);
  await option(page, 'A Kenyan politician and economist').click();
  await submit(page).click();
  await dismiss(page);
  expect(await page.evaluate(() => localStorage.getItem('tribe:v2:trivia-progress'))).toBe('1');
  await toQuestion(page);
  await expect(trivia(page).getByRole('heading')).toHaveText('Which county was Muriithi Governor of?');
});

test('can be closed at any point on the way in', async ({ page }) => {
  const errors: Error[] = [];
  page.on('pageerror', (error) => errors.push(error));
  await open(page);
  for (const moment of [200, 1_000, 2_100, 2_800, 3_500]) {
    await pass(page, 30_000 + moment);
    await dismiss(page);
  }
  expect(errors).toEqual([]);
});

test('reduced motion gets the result without confetti or counting', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  await toQuestion(page);
  await option(page, 'A Kenyan politician and economist').click();
  await submit(page).click();
  await pass(page, 1_000);
  await expect(trivia(page).getByRole('heading', { name: 'You nailed it' })).toBeVisible();
  await expect(trivia(page).getByText('250MB / 1GB')).toBeVisible();
  await expect(confetti(page)).toHaveCount(0);
});

test('every question fits its card and marks its own answer', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page);
  for (const { id, text, options, answer } of questions) {
    await toQuestion(page);
    await expect(trivia(page).getByRole('heading')).toHaveText(text);
    // Words stay inside their button, clear of the tick, on two lines at most
    const spills = await trivia(page)
      .locator('li button')
      .evaluateAll((buttons) =>
        buttons.filter((button) => {
          const range = document.createRange();
          range.selectNode([...button.childNodes].find((node) => node.nodeType === Node.TEXT_NODE)!);
          const words = range.getBoundingClientRect();
          const edge = button.getBoundingClientRect();
          return words.top < edge.top || words.bottom > edge.bottom || words.right > edge.right - 24;
        }).map((button) => button.textContent),
      );
    expect(spills).toEqual([]);
    await trivia(page).getByRole('listitem').nth(answer).getByRole('button').click();
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/q-${id}.png` });
    await submit(page).click();
    await expect(option(page, options[answer]).getByRole('img', { name: 'Correct answer' })).toBeVisible();
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/m-${id}.png` });
    await pass(page, 1_000);
    await expect(trivia(page).getByRole('heading', { name: 'You nailed it' })).toBeVisible();
    await dismiss(page);
  }
});

const SIZES = {
  phone: [375, 812],
  'small-phone': [320, 568],
  landscape: [844, 390],
  tablet: [768, 1024],
  desktop: [1440, 900],
  large: [2560, 1440],
} as const;

for (const [name, [width, height]] of Object.entries(SIZES)) {
  test(`every step fits on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    const shot = async (step: string) => {
      if (!SHOTS) return;
      await page.waitForTimeout(1_000);
      await page.screenshot({ path: `${SHOTS}/${name}-${step}.png` });
    };
    const fits = async (...targets: ReturnType<typeof close>[]) => {
      for (const target of targets) {
        // Entrance animations overshoot, so wait for them to settle
        await expect(async () => {
          const box = (await target.boundingBox())!;
          expect(box.x).toBeGreaterThanOrEqual(0);
          expect(box.y).toBeGreaterThanOrEqual(0);
          expect(box.x + box.width).toBeLessThanOrEqual(width);
          expect(box.y + box.height).toBeLessThanOrEqual(height);
        }).toPass({ timeout: 4_000 });
      }
    };
    await pass(page, 30_000);
    await fits(trivia(page).getByAltText('Treasure chest'), close(page));
    await shot('1-closed');
    await pass(page, 1_900);
    await fits(trivia(page).getByAltText('Open treasure chest'), close(page));
    await shot('2-open');
    await pass(page, 1_700);
    await fits(trivia(page).getByRole('heading'), timer(page), submit(page), close(page));
    await shot('3-question');
    await pass(page, 6_000);
    await option(page, 'A Kenyan politician and economist').click();
    await shot('4-selected');
    await submit(page).click();
    await fits(trivia(page).getByRole('heading'), claim(page), close(page));
    await shot('5-correct');
    await dismiss(page);

    await page.evaluate(() => localStorage.setItem('tribe:v2:trivia-progress', '4'));
    await toQuestion(page);
    await option(page, 'Nyeri').click();
    await submit(page).click();
    await fits(trivia(page).getByRole('heading'), claim(page), close(page));
    await shot('6-wrong-full');

    await pass(page, 1_000);
    await claim(page).click();
    await pass(page, 300);
    await network(page, 'Safaricom').check();
    await phone(page).fill('0712345678');
    await expect(proceed(page)).toBeEnabled();
    expect(await claimScreen(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    await shot('7-claim');
    await proceed(page).click();
    await pass(page, 400);
    await fits(claimScreen(page).getByRole('button', { name: 'Done' }));
    await shot('8a-burst');
    await pass(page, 4_000);
    await shot('8-claimed');
    await claimScreen(page).getByRole('button', { name: 'View details' }).click();
    await shot('9-details');
  });
}
