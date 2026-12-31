import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { chromium } from 'playwright-core';

const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PAGES = ['/', '/about', '/programmes', '/gallery', '/get-involved'];
const VIEWPORTS = [
  { name: '1366px', width: 1366, height: 900 },
  { name: '768px', width: 768, height: 1024 },
  { name: '390px', width: 390, height: 844 },
];

const server = createApp({ env: { NODE_ENV: 'development' } });
const listener = await new Promise((resolve) => {
  const s = server.listen(0, '127.0.0.1', () => resolve(s));
});
const base = `http://127.0.0.1:${listener.address().port}`;

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const results = [];

try {
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });

    for (const route of PAGES) {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const h1 = await page.locator('h1').first().textContent();
      assert.ok(h1 && h1.trim().length > 0, `Missing h1 on ${route}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert.ok(overflow <= 1, `Horizontal overflow of ${overflow}px on ${viewport.name} ${route}`);
      const broken = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        imgs.forEach((img) => { img.loading = 'eager'; });
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? null
              : new Promise((resolve) => {
                  img.addEventListener('load', resolve, { once: true });
                  img.addEventListener('error', resolve, { once: true });
                })
          )
        );
        return imgs.filter((img) => !img.naturalWidth).map((img) => img.getAttribute('src'));
      });
      assert.deepEqual(broken, [], `Broken images on ${viewport.name} ${route}: ${broken.join(', ')}`);
      const bodyText = await page.locator('body').textContent();
      assert.ok(!bodyText.includes('[TO BE CONFIRMED]'), `Placeholder text visible on ${viewport.name} ${route}`);
      results.push(`${viewport.name} ${route}: h1="${h1.trim().slice(0, 45)}", overflow=${overflow}px, images OK`);
    }

    // Hero layout and content
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);
    assert.match(await page.locator('.hero__label').textContent(), /RAISING MINDS\. RESTORING HOPE\./);
    assert.equal(await page.locator('.hero__title-navy').textContent(), 'Minds Beyond Limits.');
    assert.equal(await page.locator('.hero__title-gold').textContent(), 'Brighter Futures.');
    assert.equal(await page.getByText('Watch Our Story').count(), 0, 'Watch Our Story should be hidden without a video');
    assert.equal(await page.locator('.hero__proof-number').textContent(), '300+');
    assert.match(await page.locator('.hero-float-card').textContent(), /Ekiti and Osun/);
    assert.equal(await page.locator('.hero__avatar').count(), 4);
    assert.equal(await page.locator('.nav__link').count(), 5);
    assert.equal(await page.locator('.nav__cta').textContent(), 'Become a Volunteer');
    assert.equal(await page.locator('.nav__link.active').textContent(), 'Home');
    const heroOpacity = await page.locator('.hero__title').evaluate((el) => getComputedStyle(el).opacity);
    assert.equal(heroOpacity, '1', 'Hero title did not finish fading in');
    const [copy, visual] = await Promise.all([
      page.locator('.hero__copy').boundingBox(),
      page.locator('.hero__visual').boundingBox(),
    ]);
    if (viewport.width >= 980) {
      assert.ok(visual.x > copy.x + copy.width - 120, 'Hero columns are not side by side on desktop');
    } else {
      assert.ok(visual.y > copy.y + copy.height - 40, 'Hero columns are not stacked on smaller screens');
    }
    await page.evaluate(() => window.scrollTo(0, 400));
    assert.equal(await page.locator('.site-header.is-scrolled').count(), 1, 'Sticky nav shadow state did not activate');
    await page.evaluate(() => window.scrollTo(0, 0));
    results.push(`${viewport.name} hero: two-colour title, CTA, 300+ count-up, 2 States card, nav shadow OK`);

    if (viewport.name === '1366px') {
      assert.equal(await page.locator('.nav__toggle').isVisible(), false, 'Mobile toggle shown on desktop');
      assert.equal(await page.locator('.nav__links').isVisible(), true, 'Nav links hidden on desktop');
    } else {
      assert.equal(await page.locator('.nav__toggle').isVisible(), true, `Mobile toggle hidden at ${viewport.name}`);
      assert.equal(await page.locator('.nav__links').isVisible(), false, `Nav menu open by default at ${viewport.name}`);
      await page.locator('.nav__toggle').click();
      assert.equal(await page.locator('.nav__links').isVisible(), true, 'Nav menu did not open');
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.nav__links').isVisible(), false, 'Nav menu did not close on Escape');
      results.push(`${viewport.name} nav: toggle open + Escape close OK`);
    }

    // Gallery lightbox
    await page.goto(`${base}/gallery`, { waitUntil: 'networkidle' });
    const count = await page.locator('.gallery__item').count();
    assert.ok(count > 0, 'Gallery is empty');
    await page.locator('.gallery__item').first().click();
    assert.equal(await page.locator('[role="dialog"]').isVisible(), true, 'Lightbox did not open');
    await page.keyboard.press('ArrowRight');
    assert.match(await page.locator('.lightbox__bar .gallery__date').textContent(), /2 of /);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('[role="dialog"]').count(), 0, 'Lightbox did not close');
    results.push(`${viewport.name} gallery: ${count} photos, lightbox arrows + Escape OK`);

    // Contact form
    await page.goto(`${base}/get-involved`, { waitUntil: 'networkidle' });
    await page.locator('button[type="submit"]').click();
    assert.equal(await page.locator('.field__error').count(), 3, 'Expected 3 validation errors');
    await page.waitForTimeout(2200); // server minimum submit-time check
    await page.fill('#name', 'Browser Test');
    await page.fill('#email', 'browser@example.com');
    await page.fill('#message', 'Hello from the browser smoke test, I would like to volunteer.');
    await page.selectOption('#interest', 'contact');
    await page.locator('button[type="submit"]').click();
    await page.locator('.status--success').waitFor({ timeout: 5000 });
    results.push(`${viewport.name} form: validation + successful POST OK`);

    assert.deepEqual(errors, [], `Browser console/page errors on ${viewport.name}: ${errors.join('; ')}`);
    await context.close();
  }

  console.log('BROWSER SMOKE TEST PASSED');
  for (const line of results) console.log(' ✓', line);
} finally {
  await browser.close();
  await new Promise((resolve) => listener.close(resolve));
}
