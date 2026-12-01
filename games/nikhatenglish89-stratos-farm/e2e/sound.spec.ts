import { test, expect, Page } from '@playwright/test';

const SAVE = () => {
  const now = Date.now();
  return {
    version: 5, coins: 500, gems: 5, xp: 40, level: 3, inventory: { wheat: 5 }, plots: [], buildings: [], animals: [], jobs: [],
    orders: [], orderCooldowns: {}, orderCounter: 5, expanded: [], clearedObstacles: [], moved: {}, stats: {}, claimed: [],
    daily: { day: -1, ids: [], base: {}, claimed: [] }, tutorialDone: true, nextId: 9, lastSeen: now, ledger: [], nextLedgerId: 1, idem: {}, idemOrder: [],
  };
};
// leaves the sound preference alone, so the test sees what a real player sees
async function openHome(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript((save) => { if (!localStorage.getItem('stratos_farm_save_v1')) localStorage.setItem('stratos_farm_save_v1', JSON.stringify(save)); }, SAVE());
  await page.goto('/app.html?debug=1');
  await expect(page.getByTestId('play')).toBeVisible({ timeout: 30000 });
  return errors;
}
const music = (page: Page) => page.evaluate(() => (window as any).__farm.music());
const farmTune = (page: Page) => page.evaluate(() => { const h = new Date().getHours(); return h >= 18 || h < 6 ? 'music_evening' : 'music_farm_day'; });

test('sound is on by default, starts after the first tap and follows the mood', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await openHome(page);
  await expect(page.getByTestId('home-music')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('home-sfx')).toHaveAttribute('aria-pressed', 'true');
  expect(await music(page)).toBe('');                       // silent until the first tap

  await page.getByTestId('play').click();
  await expect(page.getByTestId('top-bar')).toBeVisible({ timeout: 30000 });
  const tune = await farmTune(page);
  await expect.poll(() => music(page), { timeout: 30000 }).toBe(tune);
  await expect(page.getByTestId('sound-toggle')).toHaveAttribute('aria-pressed', 'true');

  // the market has its own tune, and the farm tune comes back
  await page.getByTestId('nav-market').click();
  await expect.poll(() => music(page), { timeout: 15000 }).toBe('music_market');
  await page.getByTestId('nav-farm').click();
  await expect.poll(() => music(page), { timeout: 15000 }).toBe(tune);
  expect(errors).toEqual([]);
});

test('the sound button on the farm mutes everything, and the choice is remembered', async ({ page }) => {
  test.setTimeout(120_000);
  await openHome(page);
  await page.getByTestId('play').click();
  await expect(page.getByTestId('top-bar')).toBeVisible({ timeout: 30000 });
  await expect.poll(() => music(page), { timeout: 30000 }).not.toBe('');

  const btn = page.getByTestId('sound-toggle');
  const box = (await btn.boundingBox())!, nav = (await page.getByTestId('bottom-nav').boundingBox())!;
  expect(box.y).toBeGreaterThan(70); expect(box.y + box.height).toBeLessThanOrEqual(nav.y);   // on the screen, clear of the bars
  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect.poll(() => music(page), { timeout: 5000 }).toBe('');

  await page.reload();                                      // muted stays muted
  await expect(page.getByTestId('home-music')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByTestId('home-sfx')).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('play').click();
  await expect(page.getByTestId('top-bar')).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(1500);
  expect(await music(page)).toBe('');
  await expect(page.getByTestId('sound-toggle')).toHaveAttribute('aria-pressed', 'false');

  await page.getByTestId('sound-toggle').click();           // and it can come back
  await expect.poll(() => music(page), { timeout: 30000 }).not.toBe('');
});
