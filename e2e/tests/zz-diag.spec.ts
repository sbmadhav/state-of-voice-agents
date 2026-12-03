// TEMPORARY (pull request 5): find what makes WebKit's page process grow without limit after the
// sources filter click on the October edition. Remove before merging.
import { test, expect } from './fixtures';

const URL = '/state-of-voice-agents/editions/2026-10/';
// [name, keep the policy, dark theme, voice-over manifest answered, comments script answered]
const CASES = [['B nocsp light', false, false, true, true], ['D nocsp dark noaudio', false, true, false, true], ['E nocsp dark', false, true, true, true], ['F nocsp dark nocomments', false, true, true, false]] as const;

for (const [name, csp, dark, audio, comments] of CASES) {
  test(`diag ${name}`, async ({ page }) => {
    test.setTimeout(25_000);
    if (!csp) await page.route('**/editions/2026-10/', async route => {
      const r = await route.fetch();
      const body = (await r.text()).replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
      await route.fulfill({ response: r, body });
    });
    if (!audio) await page.route(/\/audio\/2026-10\/manifest\.json/, route => route.fulfill({ status: 404, body: '' }));
    if (!comments) await page.route(/utteranc\.es/, route => route.abort());
    page.on('console', m => console.log(`[console] ${name} ${m.type()} ${m.text().slice(0, 200)}`));
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(URL, { waitUntil: 'load' });
    console.log(`[diag] ${name} policies=${await page.locator('meta[http-equiv="Content-Security-Policy"]').count()} listen=${await page.locator('.listen button').count()}`);
    if (dark) {
      await page.locator('.md-header #themeBtn').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    }
    console.log(`[diag] ${name} click filter`);
    await page.locator('#sf button[data-f="ind"]').click();
    for (let i = 0; i < 8; i++) {
      const t = Date.now();
      await page.evaluate(() => 1);
      console.log(`[diag] ${name} alive ${i} ${Date.now() - t}ms frames=${page.frames().length}`);
      await page.waitForTimeout(1000);
    }
  });
}
