// TEMPORARY (pull request 5): find what makes WebKit's page process grow without limit on the October
// edition in the dark theme with the voice-over players. Remove before merging.
import { test, expect } from './fixtures';

const URL = '/state-of-voice-agents/editions/2026-10/';
// [name, click the sources filter, edit made to the page's script]
const CASES: [string, boolean, (html: string) => string][] = [
  ['G dark players nofilter', false, h => h],
  ['H dark players nosrc', true, h => h.replace('au.src=srcOf(f);', '').replace('au.src=srcOf(files[sec.id]);', '')],
  ['I dark players nocontrols', true, h => h.replace('<audio controls preload="none"></audio>', '<audio preload="none"></audio>').replace('<audio id="listen-all-audio" controls', '<audio id="listen-all-audio"')],
];

for (const [name, filter, edit] of CASES) {
  test(`diag ${name}`, async ({ page }) => {
    test.setTimeout(25_000);
    await page.route('**/editions/2026-10/', async route => {
      const r = await route.fetch();
      const before = (await r.text()).replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
      const body = edit(before);
      console.log(`[diag] ${name} edited=${body !== before}`);
      await route.fulfill({ response: r, body });
    });
    page.on('console', m => console.log(`[console] ${name} ${m.type()} ${m.text().slice(0, 200)}`));
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(URL, { waitUntil: 'load' });
    console.log(`[diag] ${name} listen=${await page.locator('.listen button').count()} srcs=${await page.evaluate(() => [...document.querySelectorAll('audio')].filter(a => a.getAttribute('src')).length)} controls=${await page.locator('audio[controls]').count()}`);
    await page.locator('.md-header #themeBtn').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    console.log(`[diag] ${name} dark`);
    if (filter) { await page.locator('#sf button[data-f="ind"]').click(); console.log(`[diag] ${name} filtered`); }
    for (let i = 0; i < 8; i++) {
      const t = Date.now();
      await page.evaluate(() => 1);
      console.log(`[diag] ${name} alive ${i} ${Date.now() - t}ms`);
      await page.waitForTimeout(1000);
    }
  });
}
