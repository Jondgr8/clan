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
    const small = [...document.querySelectorAll('main *')].filter(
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
