const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.RELEASE_PREVIEW_URL || 'http://127.0.0.1:4321';
const widths = [1920, 1440, 1280, 1024, 768, 390, 320];
const routes = ['/', '/work/', '/work/superbalist/', '/about/', '/magazine/', '/contact/'];

async function testRelease() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const failures = [];
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      page.setDefaultTimeout(8000);
      for (const route of routes) {
        try {
          const response = await page.goto(new URL(route, base).href);
          assert.equal(response.status(), 200, route);
          await page.evaluate(() => document.fonts.ready);
          assert.equal(await page.locator('main h1').count(), 1, route);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, route + ' overflow at ' + width);
          if (route === '/work/') {
            assert.equal(await page.locator('h1').innerText(), 'CURATED');
            const pictures = await page.locator('[data-work-index] .work-v2-card:has(img)').evaluateAll(cards => cards.map(card => card.id).sort());
            assert.deepEqual(pictures, ['project-bagme', 'project-hallys', 'project-superbalist']);
            const display = await page.locator('h1').evaluate(el => {
              const {fontFamily, fontSize, fontWeight, lineHeight} = getComputedStyle(el);
              return {fontFamily, fontSize, fontWeight, lineHeight};
            });
            assert.match(display.fontFamily, /Big Shoulders/);
            assert.equal(display.fontWeight, '700');
            if (width === 1920) assert.equal(display.fontSize, '132px');
            assert.equal(display.fontSize, display.lineHeight);
            assert.equal(await page.locator('.work-v2-hero').count(), 0);
            assert.equal(await page.locator('[data-category-nav]').count(), 0);
            const cards = page.locator('[data-work-index] a.work-v2-card:visible');
            const destinations = () => cards.evaluateAll(items => items.map(item => item.pathname));
            const collection = await destinations();
            assert.equal(new Set(collection).size, 18);
            for (const view of ['list', 'visual']) {
              const button = page.locator('[data-work-view="' + view + '"]');
              await button.click();
              assert.deepEqual(await destinations(), collection);
              assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
              assert.equal(await button.getAttribute('aria-pressed'), 'true');
              assert.equal(await page.locator('#project-superbalist .work-v2-card-media').isVisible(), view === 'visual');
            }
            await page.locator('#project-superbalist').click();
            assert.equal(new URL(page.url()).pathname, '/work/superbalist/');
            await page.goBack();

          }
          if (route === '/about/') {
            const rows = page.locator('.accordion details');
            assert.equal(await rows.count(), 7);
            for (const row of await rows.all()) {
              const summary = row.locator('summary');
              await summary.focus();
              await page.keyboard.press('Enter');
              assert.equal(await row.locator('p').isVisible(), true);
              await page.keyboard.press('Space');
              assert.equal(await row.locator('p').isVisible(), false);
            }
            if (width < 768) {
              await page.locator('.nav-toggle').click();
              assert.equal(await page.locator('.mobile-menu').getAttribute('aria-hidden'), 'false');
              await page.keyboard.press('Escape');
              assert.equal(await page.locator('.nav-toggle').getAttribute('aria-expanded'), 'false');
            }
          }
          if (route === '/') {
            assert.equal(await page.locator('.featured-project.project-golds-gym').count(), 0);
            const covers = await page.locator('.featured-project img').evaluateAll(items => items.map(img => new URL(img.src).pathname).sort());
            assert.deepEqual(covers, ['/media/template-studies/hallys-card.webp', '/media/template-studies/superbalist-card.webp']);
            const video = page.locator('.hero video');
            assert.equal(await video.evaluate(el => el.paused), true);
            const toggle = page.locator('.hero .media-toggle');
            await toggle.click();
            await page.waitForFunction(() => {
              const film = document.querySelector('.hero video');
              return film.currentTime > 0 || film.error;
            }).catch(async error => {
              const state = await video.evaluate(el => ({
                source: el.currentSrc, paused: el.paused, ready: el.readyState,
                network: el.networkState, error: el.error?.message, visibility: document.visibilityState,
              }));
              throw new Error(error.message + ' ' + JSON.stringify(state));
            });
            assert.ok(await video.evaluate(el => !el.error), 'Hero film decode: ' + await video.evaluate(el => el.error?.message));
            await toggle.click();
            assert.equal(await video.evaluate(el => el.paused), true);
          }
          if (['/about/', '/work/'].includes(route) && [320, 1920].includes(width)) {
            await page.addScriptTag({path: require.resolve('axe-core/axe.min.js')});
            const issues = await page.evaluate(async () => (await axe.run(document, {
              runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa']},
            })).violations.map(v => ({id: v.id, elements: v.nodes.map(n => n.target)})));
            assert.deepEqual(issues, [], route + ' at ' + width + ': ' + JSON.stringify(issues));
          }
        } catch (error) {
          const message = width + 'px ' + route + ' ' + error.message;
          failures.push(message);
          console.error(message);
        }
      }
      console.log('Checked six connected pages at ' + width + 'px');
      await page.close();
    }
    assert.equal(failures.length, 0, failures.join("\n"));
  } finally { await browser.close(); }
}
testRelease().catch(error => { console.error(error); process.exitCode = 1; });
