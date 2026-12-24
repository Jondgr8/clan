import { expect, test, type Page } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] }, viewport: { width: 390, height: 844 } });

const shot = async (page: Page, name: string, fullPage = false) => {
  if (!process.env.SHOTS) return;
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage });
};

/** Stands in for YouTube: a player that keeps time while it plays. */
const youtube = `
  window.YT = { Player: class {
    constructor(place, { videoId, events }) {
      const frame = document.createElement('iframe');
      place.replaceWith(frame);
      this.events = events; this.time = 0; window.fake = this;
      this.load(videoId);
      this.timer = setInterval(() => { if (this.on) this.time += 0.1; }, 100);
      setTimeout(() => { events.onReady(); this.playVideo(); });
    }
    load(id) { this.id = id; this.time = 0; }
    set(on) { this.on = on; this.events.onStateChange({ data: on ? 1 : 2 }); }
    playVideo() { this.set(true); }
    pauseVideo() { this.set(false); }
    seekTo(time) { this.time = time; }
    getCurrentTime() { return this.time; }
    getDuration() { return 346; }
    loadVideoById(id) { this.load(id); this.set(true); }
    loadModule() {}
    setOption(module, option, track) { this.captions = Boolean(track.languageCode); }
    destroy() { clearInterval(this.timer); window.fake = null; }
  } };
  window.onYouTubeIframeAPIReady();
`;
const fake = (page: Page, key: string) => page.evaluate((name) => (window as any).fake?.[name], key);

/** No text under 11px, nothing wider than the screen. */
async function fits(page: Page) {
  const problems = await page.evaluate(() => {
    // Text that is part of a picture, such as the one on a PDF icon, is said again beside it
    const small = [...document.querySelectorAll('main *:not([aria-hidden])')].filter(
      (element) => [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim()) && parseFloat(getComputedStyle(element).fontSize) < 11,
    );
    return [...small.map((element) => element.textContent), ...(document.documentElement.scrollWidth > innerWidth ? ['too wide'] : [])];
  });
  expect(problems).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.route(/youtube/, (route) => route.fulfill({ contentType: 'text/javascript', body: youtube }));
  await page.goto('/clans/government-1');
  await page.getByRole('button', { name: 'Join clan' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Join clan' }).click();
  await page.getByRole('button', { name: 'Explore the Clan' }).click();
});

test('two topics can be liked, answered and voted on, and it is all kept', async ({ page }) => {
  await expect(page.getByText('2 topics created')).toBeVisible();
  const topics = page.getByRole('list', { name: 'Topics' }).getByRole('listitem');
  await expect(topics).toHaveCount(2);
  // The Clan Chief posts them all, under the Clan's own picture
  const picture = await page.locator('main img').first().getAttribute('src');
  for (const topic of await topics.all()) {
    await expect(topic).toContainText('Team Ndiritu @team_ndiritu');
    await expect(topic.locator('img').first()).toHaveAttribute('src', picture!);
  }
  await fits(page);
  await shot(page, 'topics', true);
  await topics.first().getByRole('button', { name: 'Like, 10 likes' }).click();
  await topics.first().getByRole('link').click();
  await expect(page.getByRole('heading', { name: 'Ndiritu, the man for the job' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Like, 11 likes' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Sample conversation, for the demo.')).toBeAttached();
  await fits(page);
  await shot(page, 'topic', true);

  const comments = page.getByRole('list', { name: 'Comments' }).getByRole('listitem');
  await expect(comments).toHaveCount(6);
  await comments.first().getByRole('button', { name: 'Agree, 8' }).click();
  await comments.first().getByRole('button', { name: 'Disagree, 0' }).click();
  await expect(comments.first().getByRole('button', { name: 'Agree, 8' })).toBeVisible();
  await comments.first().getByRole('button', { name: 'Reply to Peter Kimani' }).click();
  const input = page.getByRole('textbox', { name: 'Join the conversation' });
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('@kimani_dairy ');
  await page.keyboard.type('Good question');
  await page.keyboard.press('Enter');
  await expect(comments).toHaveCount(7);
  await expect(comments.last()).toContainText('@kimani_dairy Good question');
  await shot(page, 'topic-sent');
  await page.reload();
  await expect(comments).toHaveCount(7);
  await expect(comments.first().getByRole('button', { name: 'Disagree, 1' })).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'Back' }).click();
  await topics.nth(1).getByRole('link').click();
  await expect(comments).toHaveCount(5);
  await shot(page, 'topic-2', true);
});

test('a comment that fails to send stays in the field', async ({ page }) => {
  await page.goto('/clans/government-1/topics/political-journey?state=save-error');
  await page.getByRole('textbox', { name: 'Join the conversation' }).fill('Hello');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('status')).toContainText("Couldn't send your comment");
  await expect(page.getByRole('textbox', { name: 'Join the conversation' })).toHaveValue('Hello');
});

test('the gallery keeps photos in folders, which open and close', async ({ page }) => {
  await page.getByRole('tab', { name: 'Gallery' }).click();
  const folders = page.getByRole('list', { name: 'Albums' }).getByRole('button');
  const photos = page.getByRole('list', { name: 'Photos' }).getByRole('button');
  await expect(folders).toHaveCount(6);
  await fits(page);
  await shot(page, 'gallery', true);
  await folders.first().click();
  await expect(photos).toHaveCount(30);
  await page.getByRole('button', { name: 'All albums' }).click();
  await folders.filter({ hasText: 'Traders' }).click();
  await expect(page.getByRole('heading', { name: 'Nyahururu market traders' })).toBeVisible();
  await expect(photos).toHaveCount(6);
  await page.goBack();
  await expect(folders).toHaveCount(6);
  await page.goForward();
  await page.reload();
  await expect(photos).toHaveCount(6);
  await fits(page);
  await shot(page, 'folder', true);
  await photos.first().click();
  const viewer = page.getByRole('dialog', { name: 'Photo' });
  await expect(viewer).toContainText('1 of 6');
  await expect(viewer.getByRole('button', { name: 'Previous photo' })).toBeDisabled();
  await viewer.getByRole('button', { name: 'Next photo' }).click();
  await page.keyboard.press('ArrowRight');
  await expect(viewer).toContainText('3 of 6');
  await shot(page, 'photo');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
});

test('members are listed, and marked as samples', async ({ page }) => {
  await page.getByRole('button', { name: '13 Clan members' }).click();
  const panel = page.getByRole('tabpanel');
  await expect(panel.getByRole('region', { name: 'Clan Chief' })).toContainText('Team Ndiritu');
  await expect(panel).toContainText('Wanjiru Kamau');
  await expect(panel).toContainText('Esther Njeri');
  await expect(panel).not.toContainText('more member');
  await expect(panel).toContainText('Sample members, for the demo.');
  await fits(page);
  await shot(page, 'members', true);
});

test('documentaries play inside the app, with every control working', async ({ page, context }) => {
  await page.getByRole('tab', { name: 'Streams' }).click();
  await expect(page.getByRole('region', { name: 'Documentaries' }).getByRole('link')).toHaveCount(2);
  await fits(page);
  await shot(page, 'streams', true);
  await page.getByRole('link', { name: /Leadership by Example/ }).click();
  await fits(page);
  await shot(page, 'stream');
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Connect to the internet');
  await context.setOffline(false);
  await page.getByRole('button', { name: 'Like', exact: true }).click();
  await page.getByRole('button', { name: 'Play', exact: true }).click();

  const player = page.getByRole('dialog');
  await expect(player.getByRole('button', { name: 'Pause' })).toBeVisible();
  expect(await fake(page, 'id')).toBe('G26OgrrvBC0');
  await player.getByRole('button', { name: 'Pause' }).click();
  expect(await fake(page, 'on')).toBe(false);
  const before = await fake(page, 'time');
  await player.getByRole('button', { name: 'Forward 10 seconds' }).click();
  expect(await fake(page, 'time')).toBeGreaterThanOrEqual(before + 9);
  await player.getByRole('button', { name: 'Back 10 seconds' }).click();
  await player.getByRole('button', { name: 'Back 10 seconds' }).click();
  expect(await fake(page, 'time')).toBe(0);
  await player.getByRole('slider', { name: 'Progress' }).fill('173');
  expect(await fake(page, 'time')).toBe(173);
  await expect(player.getByLabel('Time left')).toHaveText('2:53');
  expect(await fake(page, 'captions')).toBe(false);
  await player.getByRole('button', { name: 'Subtitles' }).click();
  expect(await fake(page, 'captions')).toBe(true);
  await shot(page, 'player');
  await player.getByRole('button', { name: 'Videos' }).click();
  await shot(page, 'player-videos');
  await player.getByRole('button', { name: /outgoing Governor/ }).click();
  expect(await fake(page, 'id')).toBe('opNe0-6SKO4');
  await player.getByRole('button', { name: 'Next' }).click();
  await player.getByRole('button', { name: 'Next' }).click();
  expect(await fake(page, 'id')).toBe('rsY8tynwrBc');
  await player.getByRole('button', { name: 'Close player' }).click();
  await expect(player).toBeHidden();
  expect(await fake(page, 'id')).toBeUndefined();
  // Closes on the video that was on
  await expect(page.getByRole('heading', { name: 'In the footsteps of Uncle Kibaki' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('tab', { name: 'Streams' })).toHaveAttribute('aria-selected', 'true');
});

test('a video that cannot load can be tried again', async ({ page }) => {
  await page.unroute(/youtube/);
  let blocked = true;
  await page.route(/youtube/, (route) => (blocked ? route.abort() : route.fulfill({ contentType: 'text/javascript', body: youtube })));
  await page.goto('/clans/government-1/streams/footsteps-of-kibaki');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Open in YouTube' })).toBeVisible();
  blocked = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
});

test('the gallery also has videos, documents and links', async ({ page, context }) => {
  await page.getByRole('tab', { name: 'Gallery' }).click();
  await expect(page.getByRole('tab', { name: 'Photos' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('list', { name: 'Albums' })).toBeVisible();

  await page.getByRole('tab', { name: 'Docs' }).click();
  await expect(page.getByRole('list', { name: 'Albums' })).toHaveCount(0);
  await fits(page);
  await shot(page, 'docs', true);
  for (const link of await page.getByRole('region', { name: 'This month' }).getByRole('link').all()) {
    const file = await context.request.get(new URL((await link.getAttribute('href'))!, page.url()).href);
    expect(file.headers()['content-type']).toBe('application/pdf');
    const size = Math.round((await file.body()).length / 1024);
    await expect(link).toContainText(`1 page · ${size} KB · PDF`);
  }

  await page.getByRole('tab', { name: 'Links' }).click();
  await expect(page.getByRole('list', { name: 'Links' }).getByRole('link')).toHaveCount(6);
  await fits(page);
  await shot(page, 'links', true);
  await page.reload();
  await expect(page.getByRole('tab', { name: 'Links' })).toHaveAttribute('aria-selected', 'true');

  await page.getByRole('tab', { name: 'Videos' }).click();
  await expect(page.getByRole('list', { name: 'Videos' }).getByRole('link')).toHaveCount(3);
  await fits(page);
  await shot(page, 'videos', true);
  await page.getByRole('link', { name: 'Leadership by Example, 5:46' }).click();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByRole('tab', { name: 'Videos' })).toHaveAttribute('aria-selected', 'true');
});

/** A finger moving over the tab's content, in small steps. */
async function swipe(page: Page, x: number, y = 0) {
  const touch = await page.context().newCDPSession(page);
  const from = { x: x < 0 ? 330 : 60, y: 600 };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
  for (let step = 1; step <= 8; step++) {
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + (x * step) / 8, y: from.y + (y * step) / 8 }] });
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await touch.detach();
}

test.describe('with a finger', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('swiping goes from tab to tab', async ({ page }) => {
    const selected = (name: string) => expect(page.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true');
    await selected('Topics');
    await swipe(page, 200); // Nothing before the first tab
    await selected('Topics');
    await swipe(page, -40); // Too short
    await selected('Topics');
    await swipe(page, -120, -200); // Scrolling
    await selected('Topics');
    for (const tab of ['Photos', 'Videos', 'Docs', 'Links', 'Store', 'Members', 'Streams']) {
      await swipe(page, -200);
      await selected(tab);
    }
    await swipe(page, -200);
    await selected('Streams');
    for (const tab of ['Members', 'Store', 'Links']) {
      await swipe(page, 200);
      await selected(tab);
    }

    // From inside a folder, back to the folders
    await page.getByRole('tab', { name: 'Photos' }).click();
    await page.getByRole('list', { name: 'Albums' }).getByRole('button', { name: /Traders/ }).click();
    await page.getByRole('list', { name: 'Photos' }).getByRole('button').first().click();
    await swipe(page, -200); // The next photo, not the next tab
    await expect(page.getByRole('dialog')).toContainText('2 of 6');
    await page.getByRole('button', { name: 'Close' }).click();
    await swipe(page, 200);
    await expect(page.getByRole('list', { name: 'Albums' })).toBeVisible();
    await selected('Photos');
  });

  test('the player turns on its side', async ({ page }) => {
    await page.goto('/clans/government-1/streams/leadership-by-example');
    await page.getByRole('button', { name: 'Play', exact: true }).click();
    const player = page.getByRole('dialog');
    const picture = player.locator('iframe');
    await expect(player.getByRole('button', { name: 'Pause' })).toBeVisible();
    const upright = (await picture.boundingBox())!;
    await player.getByRole('button', { name: 'Landscape' }).click();
    const turned = (await picture.boundingBox())!;
    expect(turned.height).toBeGreaterThan(turned.width);
    expect(turned.width * turned.height).toBeGreaterThan(upright.width * upright.height * 2);
    // It kept playing, and every control is on the screen and works
    expect(await fake(page, 'on')).toBe(true);
    for (const button of await player.getByRole('button').all()) {
      const box = (await button.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(390);
      expect(box.y + box.height).toBeLessThanOrEqual(844);
    }
    const bar = (await player.getByRole('slider').boundingBox())!;
    await page.mouse.click(bar.x + bar.width / 2, bar.y + bar.height / 2);
    expect(Math.abs((await fake(page, 'time')) - 173)).toBeLessThan(12);
    const touch = await page.context().newCDPSession(page);
    const at = (part: number) => [{ x: bar.x + bar.width / 2, y: bar.y + bar.height * part }];
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0.5) });
    for (const part of [0.4, 0.3, 0.2]) await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(part) });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(async () => expect(Math.abs((await fake(page, 'time')) - 69)).toBeLessThan(12)).toPass({ timeout: 2_000 });
    await shot(page, 'landscape');
    await player.getByRole('button', { name: 'Portrait' }).click();
    expect((await picture.boundingBox())!.width).toBeCloseTo(upright.width);
  });
});
