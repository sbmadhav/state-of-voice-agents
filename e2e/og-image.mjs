#!/usr/bin/env node
// The report's link-preview image, og.png: 1200 x 627, the size in every page's og:image tags.
// It is the latest edition's hero in the light scheme (eyebrow, headline, standfirst and the summary
// figures), taken with the Playwright in e2e/node_modules. Every edition's og:image points at the root
// og.png, and UPDATING.md keeps a copy in editions/<edition>/ next to the archived page.
//
//   node e2e/og-image.mjs                    writes og.png and editions/<edition>/og.png from index.html
//   node e2e/og-image.mjs --base URL         use a server that is already running
//   node e2e/og-image.mjs --out FILE         write only FILE (a trial run; the repo's og.png is untouched)
//
// Unless --base is given, it starts e2e/local-server.mjs on a free port, which serves this checkout and
// proxies the design system and fonts from the live site, so it needs the network.
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PREFIX = '/state-of-voice-agents/';
const SIZE = { width: 1200, height: 627 };

// Only what reads well at preview size stays: the page chrome, edition switcher, byline, audio
// controls, the long opening paragraphs and the exhibit caption are hidden.
const CSS = `
.topbar,.md-skip,.md-toasts,.bolt-launch,.bolt-panel,.edition-nav,.hero .byline,.hero-audio,.hero>.wrap>.prose,#fig-brief-1>figcaption{display:none!important}
.hero{padding-top:48px!important}
.hero h1{margin-top:var(--space-2)!important}
#fig-brief-1{margin-top:var(--space-5)!important}
`;

async function freePort() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.on('error', reject);
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
  });
}

async function startServer() {
  const port = await freePort();
  const child = spawn(process.execPath, [path.join(REPO, 'e2e', 'local-server.mjs'), String(port)], { stdio: ['ignore', 'ignore', 'inherit'] });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch(base + PREFIX, { signal: AbortSignal.timeout(2000) })).ok) return { base, stop: () => child.kill() }; } catch { /* not up yet */ }
    await new Promise(r => setTimeout(r, 100));
  }
  child.kill();
  throw new Error('og-image: the local server did not start');
}

async function main() {
  const args = process.argv.slice(2), opt = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--base') opt.base = args[++i];
    else if (args[i] === '--out') opt.out = args[++i];
    else throw new Error(`og-image: unknown option ${args[i]}`);
  }
  const server = opt.base ? { base: opt.base.replace(/\/$/, ''), stop() {} } : await startServer();
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: SIZE, deviceScaleFactor: 1, colorScheme: 'light', reducedMotion: 'reduce' });
    await ctx.route(/goatcounter\.com|gc\.zgo\.at|utteranc\.es/, r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await ctx.route(/\/audio\/[^/]+\/manifest\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"sections":{}}' }));
    const page = await ctx.newPage();
    const problems = [];
    page.on('pageerror', e => problems.push(e.message));
    await page.goto(server.base + PREFIX, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: CSS });
    const state = await page.evaluate(async () => {
      const faces = ['600 20px Fredoka', '400 16px "Nunito Sans"', '700 16px "Nunito Sans"', '500 14px "JetBrains Mono"'];
      await Promise.all(faces.map(f => document.fonts.load(f)));
      await document.fonts.ready;
      window.scrollTo(0, 0);
      return { fonts: faces.filter(f => !document.fonts.check(f)), edition: document.querySelector('main')?.dataset.edition };
    });
    if (state.fonts.length) problems.push(`fonts did not load: ${state.fonts.join(', ')}`);
    if (!/^\d{4}-\d{2}$/.test(state.edition || '')) problems.push('index.html has no <main data-edition="YYYY-MM">');
    if (problems.length) throw new Error('og-image: ' + problems.join('; '));
    await page.waitForTimeout(300);
    const png = await page.screenshot({ clip: { x: 0, y: 0, ...SIZE } });
    if (opt.out) {
      await writeFile(opt.out, png);
      console.log(`og-image: wrote ${opt.out} (${state.edition})`);
    } else {
      const root = path.join(REPO, 'og.png'), dir = path.join(REPO, 'editions', state.edition);
      await writeFile(root, png);
      await mkdir(dir, { recursive: true });
      await copyFile(root, path.join(dir, 'og.png'));
      console.log(`og-image: wrote og.png and editions/${state.edition}/og.png`);
    }
  } finally {
    await browser.close();
    server.stop();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });
