// Draws the extension icons and the Chrome Web Store images from the script itself, run against
// the mock Facebook pages of the tests. Run it again after the panel changes.
//
//   npm run store-assets
//
//   icons/icon-{16,32,48,128}.png          the extension's icons (in the zip, named in manifest.json)
//   store/icon-128.png                     store icon
//   store/screenshot-{1..5}-*.png          screenshots, 1280x800
//   store/promo-small-440x280.png          small promo tile
//   store/promo-marquee-1400x560.png       marquee promo tile
//
// The pages behind the panel are hidden: the images show the panel only, never anything made to
// look like Facebook.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { pages, redirects } = require('../test/mock/pages');

const ROOT = path.join(__dirname, '..');
const SCRIPT = fs.readFileSync(path.join(ROOT, 'fb-ad-disable.js'), 'utf8');
const LIB = fs.readFileSync(path.join(ROOT, 'test', 'mock', 'lib.js'), 'utf8');
const ICONS = path.join(ROOT, 'icons');
const STORE = path.join(ROOT, 'store');
const NAVY = '#14324d';
// The mock pages as the tests use them by default.
const FLAGS = { offMeta: false, listMode: 'ui', listCut: 0, plainOptions: false, slowState: false, forgetful: false, topicsFlat: false };

// The icon: a shield with a struck-through "AD". Small sizes leave the letters out.
function iconSvg(size) {
  const letters = size >= 48;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128">
  <path d="M64 12 L106 27 V61 C106 88 88 107 64 117 C40 107 22 88 22 61 V27 Z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" opacity=".85"/>
  <path d="M64 12 L106 27 V61 C106 88 88 107 64 117 C40 107 22 88 22 61 V27 Z" fill="${NAVY}"/>
  ${letters ? `<text x="64" y="77" text-anchor="middle" font-family="Arial, 'Liberation Sans', 'DejaVu Sans', sans-serif" font-weight="700" font-size="36" fill="#fff">AD</text>` : ''}
  <line x1="${letters ? 38 : 40}" y1="${letters ? 92 : 90}" x2="${letters ? 90 : 88}" y2="${letters ? 40 : 42}" stroke="${NAVY}" stroke-width="${letters ? 16 : 22}" stroke-linecap="round"/>
  <line x1="${letters ? 38 : 40}" y1="${letters ? 92 : 90}" x2="${letters ? 90 : 88}" y2="${letters ? 40 : 42}" stroke="#ef5b3f" stroke-width="${letters ? 9 : 14}" stroke-linecap="round"/>
</svg>`;
}

async function mockContext(browser, options) {
  const context = await browser.newContext(options);
  const values = new Map();
  await context.exposeFunction('__record', () => {});
  await context.exposeFunction('GM_getValue', (k, d) => (values.has(k) ? values.get(k) : d));
  await context.exposeFunction('GM_setValue', (k, v) => { values.set(k, v); });
  await context.exposeFunction('GM_deleteValue', (k) => { values.delete(k); });
  await context.addInitScript(() => { window.GM_registerMenuCommand = (name, fn) => { window.__openMenu = fn; }; });
  await context.route('**/*', (route) => route.abort());
  await context.route(/^https:\/\/(www|accountscenter)\.facebook\.com\//, (route) => {
    const url = new URL(route.request().url());
    const host = url.hostname.startsWith('accountscenter') ? 'ac' : 'www';
    const p = url.pathname.replace(/\/+$/, '') || '/';
    const js = (body) => route.fulfill({ contentType: 'text/javascript; charset=utf-8', body });
    if (p === '/__mock.js') return js(LIB);
    if (p === '/__fbad.js') return js(SCRIPT);
    const to = redirects[`${host} ${p}`];
    if (to) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: `<script>location.replace(${JSON.stringify(to)})</script>` });
    const page = pages[`${host} ${p.replace(/^(\/ads\/audience_based_advertising)\/\d+$/, '$1/:id')}`];
    return route.fulfill({
      contentType: 'text/html; charset=utf-8',
      // The mock page stays in the document for the script to work on, but is not shown.
      body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
        body { background: #e9edf1; } #main, [role=dialog] { opacity: 0 !important; }</style></head><body><div id="main"></div>
        <script>window.__flags = ${JSON.stringify(FLAGS)}</script><script src="/__mock.js"></script><script>(${page ? page.toString() : '() => {}'})()</script>
        <script src="/__fbad.js"></script></body></html>`,
    });
  });
  return context;
}

async function start(p, tasks, { level = 'default', options = {} } = {}) {
  await p.locator('button[name="start"]').waitFor();
  for (const box of await p.locator('input[name="task"]').all()) await box.setChecked(tasks.includes(await box.getAttribute('value')));
  await p.locator(`input[name="level"][value="${level}"]`).check();
  for (const [name, on] of Object.entries(options)) await p.locator(`input[name="${name}"]`).setChecked(on);
  await p.locator('select[name="speed"]').evaluate((sel) => { sel.add(new Option('T', '250')); sel.value = '250'; });
  await p.locator('button[name="start"]').click();
}

// The panel as a PNG, at twice the size it is shown at: the store images scale it down.
async function panelShot(page, file, height) {
  const later = page.locator('#fb-ad-disable-panel').locator('button', { hasText: 'Not now' });
  if (await later.count()) await later.first().click(); // the "Save your data to a file?" question
  await page.setViewportSize({ width: 420, height });
  const box = page.locator('#fb-ad-disable-panel').locator('.panel');
  await box.evaluate((el) => { el.scrollTop = 0; });
  await box.screenshot({ path: file });
}

// A store image: a caption on the left, the panel on the right.
function frame(title, text, image) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html, body { margin: 0; width: 1280px; height: 800px; overflow: hidden; }
    body { display: flex; align-items: center; gap: 56px; padding: 0 72px; box-sizing: border-box;
      background: linear-gradient(135deg, ${NAVY} 0%, #1f4e74 100%); font-family: Arial, 'Liberation Sans', sans-serif; color: #fff; }
    .text { flex: 1; }
    .icon { width: 72px; height: 72px; margin-bottom: 28px; }
    h1 { font-size: 46px; line-height: 1.15; margin: 0 0 22px; }
    p { font-size: 23px; line-height: 1.45; margin: 0; color: #d7e3ee; }
    .shot { width: 470px; height: 720px; overflow: hidden; border-radius: 10px; box-shadow: 0 18px 50px rgba(0,0,0,.45); background: #fff; flex: none; }
    .shot img { width: 470px; display: block; }
  </style></head><body>
    <div class="text"><img class="icon" src="data:image/svg+xml;base64,${Buffer.from(iconSvg(128)).toString('base64')}">
      <h1>${title}</h1><p>${text}</p></div>
    <div class="shot"><img src="data:image/png;base64,${fs.readFileSync(image).toString('base64')}"></div>
  </body></html>`;
}

function promo(width, height, withText) {
  const icon = Math.round(height * (withText ? 0.5 : 0.6));
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html, body { margin: 0; width: ${width}px; height: ${height}px; overflow: hidden; }
    body { display: flex; align-items: center; justify-content: center; gap: ${Math.round(height * 0.12)}px;
      background: linear-gradient(135deg, ${NAVY} 0%, #1f4e74 100%); font-family: Arial, 'Liberation Sans', sans-serif; color: #fff; }
    img { width: ${icon}px; height: ${icon}px; }
    h1 { font-size: ${Math.round(height * 0.11)}px; margin: 0 0 ${Math.round(height * 0.03)}px; }
    p { font-size: ${Math.round(height * 0.055)}px; margin: 0; color: #d7e3ee; max-width: ${Math.round(width * 0.5)}px; line-height: 1.35; }
  </style></head><body><img src="data:image/svg+xml;base64,${Buffer.from(iconSvg(128)).toString('base64')}">
    ${withText ? `<div><h1>FB Ad Disable</h1><p>Advertiser lists, ad topics and privacy settings, tightened from one menu.</p></div>` : ''}
  </body></html>`;
}

(async () => {
  fs.mkdirSync(ICONS, { recursive: true });
  fs.mkdirSync(STORE, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'store-'));
  const browser = await chromium.launch();

  // Icons, with a transparent background.
  const plain = await browser.newPage();
  for (const size of [16, 32, 48, 128]) {
    await plain.setViewportSize({ width: size, height: size });
    await plain.setContent(`<html><body style="margin:0;background:transparent">${iconSvg(size)}</body></html>`);
    await plain.screenshot({ path: path.join(ICONS, `icon-${size}.png`), omitBackground: true });
  }
  fs.copyFileSync(path.join(ICONS, 'icon-128.png'), path.join(STORE, 'icon-128.png'));

  // The panel. The list-based run of the mock pages has an advertiser that fails on purpose: it is
  // used for the progress image only, and forgotten before the runs whose report and history show.
  const context = await mockContext(browser, { deviceScaleFactor: 2, viewport: { width: 420, height: 1600 }, colorScheme: 'light' });
  const page = await context.newPage();
  const p = page.locator('#fb-ad-disable-panel');
  const open = async () => {
    await page.goto('https://accountscenter.facebook.com/ads/');
    await page.evaluate(() => window.__openMenu());
    await p.locator('#known', { hasText: 'remembered' }).waitFor();
  };
  // The panel's own scrolling area, scrolled so that `find(panel)` is near its top.
  const scrollTo = (find, offset) => p.locator('.panel').evaluate((el, [source, gap]) => {
    const area = [...el.querySelectorAll('*')].find((x) => /(auto|scroll)/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight);
    const target = new Function('panel', `return (${source})(panel)`)(el); // eslint-disable-line no-new-func
    if (area && target) area.scrollTop += target.getBoundingClientRect().top - area.getBoundingClientRect().top - gap;
  }, [find.toString(), offset]);
  const later = async () => { const b = p.locator('button', { hasText: 'Not now' }); if (await b.count()) await b.first().click(); };

  await open();
  await start(p, ['lists'], { options: { saveInfo: true, saveLog: true, dry: false } });
  await p.locator('#advrows tbody tr').nth(3).waitFor();
  await panelShot(page, path.join(tmp, 'progress.png'), 1500);
  await p.locator('#summary').waitFor({ timeout: 180000 });
  await context.clearCookies();
  await page.evaluate(() => Promise.all(['fbAdDisableState', 'fbAdDisableAdvertisers', 'fbAdDisableHistory', 'fbAdDisablePrefs'].map((k) => window.GM_deleteValue(k))));

  // The store images show the top 570 pixels of the panel: a panel that high scrolls the furthest.
  await page.setViewportSize({ width: 420, height: 620 });
  await open();
  await start(p, ['seen', 'adsettings'], { options: { saveInfo: true, saveLog: true, dry: false } });
  await p.locator('#summary').waitFor({ timeout: 180000 });
  await later();
  await p.locator('.panel').screenshot({ path: path.join(tmp, 'report.png') });

  await p.locator('button[name="menu"]').click();
  await start(p, ['topics', 'special'], { options: { saveLog: true } });
  await p.locator('#summary').waitFor({ timeout: 180000 });
  await later();
  await scrollTo((el) => el.querySelector('#summary'), 12);
  await p.locator('.panel').screenshot({ path: path.join(tmp, 'topics.png') });

  await p.locator('button[name="menu"]').click();
  await p.locator('[data-last="topics"]', { hasText: 'Last run' }).waitFor();
  await p.locator('input[name="level"][value="max"]').check();
  for (const box of await p.locator('input[name="task"]').all()) await box.setChecked(['lists', 'seen', 'adsettings', 'topics', 'special'].includes(await box.getAttribute('value')));
  await p.locator('.panel').screenshot({ path: path.join(tmp, 'menu.png') });
  await scrollTo((el) => [...el.querySelectorAll('h3')].find((x) => /privacy settings level/i.test(x.textContent)), 12);
  await p.locator('.panel').screenshot({ path: path.join(tmp, 'levels.png') });
  await context.close();

  const shots = [
    ['1-menu', 'Choose what to tighten', 'Tick the tasks, pick a privacy level, and press Start. The script works through Facebook’s own settings pages for you, in your own browser.', 'menu.png'],
    ['2-progress', 'Every advertiser, one by one', 'Advertisers that uploaded a list with your details are switched to “Don’t allow”, and the advertisers you saw ads from are hidden. Two progress bars and a live table show how far it is.', 'progress.png'],
    ['3-report', 'A report of every step', 'Each setting ends as Changed, Already set, Dry run or Needs manual check, with a link to the page. Export the advertiser table as CSV, and save the log.', 'report.png'],
    ['4-topics', 'Ad topics: “See less”', 'Every ad topic, and the special topics such as alcohol, gambling and politics, set to “See less”. Topics already done are remembered and skipped next time.', 'topics.png'],
    ['5-levels', 'Default, Moderate or Max', 'Tighten who can see your posts, find you and tag you. A setting is never loosened, and a dry run shows what would change first. No server: nothing leaves your browser.', 'levels.png'],
  ];
  const out = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  for (const [name, title, text, image] of shots) {
    await out.setContent(frame(title, text, path.join(tmp, image)));
    await out.screenshot({ path: path.join(STORE, `screenshot-${name}.png`) });
  }
  for (const [file, w, h, withText] of [['promo-small-440x280.png', 440, 280, true], ['promo-marquee-1400x560.png', 1400, 560, true]]) {
    await out.setViewportSize({ width: w, height: h });
    await out.setContent(promo(w, h, withText));
    await out.screenshot({ path: path.join(STORE, file) });
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('icons/ and store/ written');
})().catch((e) => { console.error(e); process.exit(1); });
