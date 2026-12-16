import { test, expect } from '@playwright/test';

test.describe('JOLLYCO 4-Page E2E & SEO', () => {
  test.beforeEach(async ({ context }) => {
    await context.route('https://pagead2.googlesyndication.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
    );
    await context.route('https://fonts.googleapis.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/css', body: '' })
    );
    await context.route('https://fonts.gstatic.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'font/woff2', body: '' })
    );
  });

  test('home loads with no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('main flow from home: create gift, copy share link, receive in new tab, play toy & persist note', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');

    await page.getByLabel('Quick child name').fill('Chloe');
    await page.getByLabel('Quick sender name').fill('Grandpa Joe');
    await page.getByRole('button', { name: /Create my gift link/i }).click();

    await expect(page.getByText(/Gift link ready for Chloe!/i)).toBeVisible({ timeout: 10_000 });
    const linkInput = page.getByLabel('Quick gift link');
    await expect(linkInput).toHaveValue(/\/gift\/JOLLY-[A-Z0-9]{5}$/);
    const giftUrl = await linkInput.inputValue();

    await page.getByRole('button', { name: /Copy link/i }).click();
    await expect(page.getByRole('button', { name: /Copied!/i })).toBeVisible();
    const copiedUrl = await page.evaluate(() => navigator.clipboard.readText());
    expect(copiedUrl).toBe(giftUrl);

    const receiverPage = await context.newPage();
    await receiverPage.goto(copiedUrl);
    await expect(receiverPage.getByRole('heading', { name: /MERRY CHRISTMAS, CHLOE!/i })).toBeVisible();
    await expect(receiverPage.getByText(/Wrapped with love by Grandpa Joe/i)).toBeVisible();

    await receiverPage.getByRole('button', { name: /REPLAY UNBOXING/i }).click();
    await receiverPage.getByRole('button', { name: /SHAKE SNOWGLOBE/i }).click();
    await expect(receiverPage.getByText(/Swirling enchanted snow for Chloe/i)).toBeVisible();

    await receiverPage.getByPlaceholder('Your Name (e.g. Grandma Rose)').fill('Auntie May');
    await receiverPage
      .getByPlaceholder('Write a cheerful note for Chloe...')
      .fill('Have the best winter break!');
    await receiverPage.getByRole('button', { name: /POST CARD/i }).click();

    await expect(receiverPage.getByText('Have the best winter break!')).toBeVisible();

    await receiverPage.reload();
    await expect(receiverPage.getByText('Have the best winter break!')).toBeVisible();
    await receiverPage.close();
  });

  test('parent creates a gift on /create, kid unboxes, plays toy, and family note persists across reload', async ({
    page,
  }) => {
    await page.goto('/create');

    await page.getByLabel("Child's First Name").fill('Chloe');
    await page.getByLabel('From').fill('Grandpa Joe');
    await page.getByRole('button', { name: /WRAP & CREATE GIFT LINK/i }).click();

    await expect(page.getByText(/Gift Box wrapped for Chloe!/i)).toBeVisible({ timeout: 10_000 });
    const linkInput = page.getByLabel('Dedicated gift link');
    await expect(linkInput).toHaveValue(/\/gift\/JOLLY-[A-Z0-9]{5}$/);
    const giftUrl = await linkInput.inputValue();

    await page.goto(giftUrl);
    await expect(page.getByRole('heading', { name: /MERRY CHRISTMAS, CHLOE!/i })).toBeVisible();

    await page.getByRole('button', { name: /SHAKE SNOWGLOBE/i }).click();
    await expect(page.getByText(/Swirling enchanted snow for Chloe/i)).toBeVisible();

    await page.getByPlaceholder('Your Name (e.g. Grandma Rose)').fill('Auntie May');
    await page.getByPlaceholder('Write a cheerful note for Chloe...').fill('Have the best winter break!');
    await page.getByRole('button', { name: /POST CARD/i }).click();

    await expect(page.getByText('Have the best winter break!')).toBeVisible();

    await page.reload();
    await expect(page.getByText('Have the best winter break!')).toBeVisible();
  });

  test('/calendar opens a door modal', async ({ page }) => {
    await page.goto('/calendar');
    await page.locator('.door-slot').nth(8).click();
    await expect(page.getByText(/Turbo Sleigh Flyby Surprise/i)).toBeVisible();
  });

  test('home first-screen advent door & gift code lookup work end-to-end', async ({ page }) => {
    await page.goto('/');

    // 1. Open Day 9 door directly from the home first screen
    await page.locator('.door-slot').nth(8).click();
    await expect(page.getByText(/Turbo Sleigh Flyby Surprise/i)).toBeVisible();
    await page.getByRole('button', { name: /Close/i }).first().click().catch(() => page.keyboard.press('Escape'));

    // 2. Lookup seeded gift code JOLLY-8K3P9 from home
    await page.getByLabel('Enter gift code').fill('JOLLY-8K3P9');
    await page.getByRole('button', { name: /^OPEN$/i }).click();
    await expect(page).toHaveURL(/\/gift\/JOLLY-8K3P9$/);
    await expect(page.getByRole('heading', { name: /MERRY CHRISTMAS, LEO!/i })).toBeVisible();

    // 3. Play Fireworks Cannon & Music Box toys
    await page.getByRole('button', { name: /LAUNCH FIREWORKS/i }).click();
    await expect(page.getByText(/Boom! North Pole Fireworks for Leo!/i)).toBeVisible();
  });

  test('/ads.txt and AdSense verification meta are served', async ({ request }) => {
    const adsRes = await request.get('/ads.txt');
    expect(adsRes.status()).toBe(200);
    expect(await adsRes.text()).toContain('pub-7364989598245798');

    const homeHtml = await (await request.get('/')).text();
    expect(homeHtml).toContain('ca-pub-7364989598245798');
  });

  test('/sitemap.xml, /robots.txt, and server-side SEO meta tags match rules', async ({ request }) => {
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain('https://christmasgiftbox.org/sitemap.xml');

    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemap = await sitemapRes.text();
    expect(sitemap).toContain('https://christmasgiftbox.org/christmas-countdown');
    expect(sitemap).toContain('https://christmasgiftbox.org/door/24');
    expect(sitemap).toContain('https://christmasgiftbox.org/parents');
    expect(sitemap).toContain('https://christmasgiftbox.org/privacy');
    expect(sitemap).toContain('https://christmasgiftbox.org/virtual-snowglobe');
    expect(sitemap).toContain('https://christmasgiftbox.org/christmas-music-box');
    expect(sitemap).toContain('https://christmasgiftbox.org/kids-christmas-games');
    expect(sitemap).not.toContain('/gift/');

    const slashRedirect = await request.get('/create/', { maxRedirects: 0 });
    expect(slashRedirect.status()).toBe(301);

    const homeHtml = await (await request.get('/')).text();
    expect(homeHtml).toContain('<title>Virtual Advent Calendar &amp; Online Gift Box | ChristmasGiftBox</title>');
    expect(homeHtml).toContain('"@type": "Organization"');
    expect(homeHtml).toContain('"@type": "WebSite"');
    expect(homeHtml).toContain('"@type": "Offer"');
    expect(homeHtml).toContain('https://christmasgiftbox.org/hero-north-pole.png');
    expect(homeHtml).toContain('/door/24');
    expect(homeHtml.toLowerCase()).not.toContain('ad-free');

    const missingRes = await request.get('/non-existent-seo-check-404');
    expect(missingRes.status()).toBe(404);

    const createHtml = await (await request.get('/create')).text();
    expect(createHtml).toContain('Send a Free Online Christmas Gift Box | ChristmasGiftBox');
    expect(createHtml).toContain('index, follow');

    const countdownHtml = await (await request.get('/christmas-countdown')).text();
    expect(countdownHtml).toContain('How Many Days Until Christmas 2026');
    expect(countdownHtml).toContain('index, follow');

    const doorHtml = await (await request.get('/door/9')).text();
    expect(doorHtml).toContain('Day 9:');
    expect(doorHtml).toContain('index, follow');

    const snowglobeHtml = await (await request.get('/virtual-snowglobe')).text();
    expect(snowglobeHtml).toContain('Virtual Snowglobe Online | ChristmasGiftBox');
    expect(snowglobeHtml).toContain('index, follow');

    const musicBoxHtml = await (await request.get('/christmas-music-box')).text();
    expect(musicBoxHtml).toContain('Free Christmas Music Box | ChristmasGiftBox');
    expect(musicBoxHtml).toContain('index, follow');

    const gamesHtml = await (await request.get('/kids-christmas-games')).text();
    expect(gamesHtml).toContain('Free Kids Christmas Games | ChristmasGiftBox');
    expect(gamesHtml).toContain('index, follow');

    const friendsHtml = await (await request.get('/friends-advent-calendar')).text();
    expect(friendsHtml).toContain('Friends Advent Calendar Online | ChristmasGiftBox');
    expect(friendsHtml).toContain('index, follow');
    expect(sitemap).toContain('https://christmasgiftbox.org/friends-advent-calendar');

    const blogHtml = await (await request.get('/blog')).text();
    expect(blogHtml).toContain('ChristmasGiftBox Guides &amp; Holiday Ideas | ChristmasGiftBox');
    expect(blogHtml).toContain('index, follow');

    const articleSlugs = [
      'christmas-gift-box-for-kids-online',
      'virtual-christmas-gift-box-ideas',
      'free-online-christmas-gift-box-no-signup',
      'christmas-gift-box-advent-calendar-guide',
      'diy-digital-christmas-gift-box-with-postcard',
      'non-chocolate-advent-calendar-for-kids',
      'christmas-gifts-for-grandchildren-far-away',
      'last-minute-christmas-gifts-for-kids',
      'christmas-gifts-for-nieces-and-nephews',
      'classroom-christmas-countdown-activities',
      'christmas-gift-box',
      'christmas-gift-box-with-lid',
      'christmas-gift-box-decoration',
      'christmas-light-up-gift-box',
      'christmas-gift-box-ideas',
      'exploding-christmas-gift-box',
    ];
    for (const slug of articleSlugs) {
      expect(sitemap).toContain(`https://christmasgiftbox.org/${slug}`);
      const html = await (await request.get(`/${slug}`)).text();
      expect(html).toContain('ChristmasGiftBox');
      expect(html).toContain('index, follow');
    }

    const giftHtml = await (await request.get('/gift/JOLLY-8K3P9')).text();
    expect(giftHtml).toContain('noindex, nofollow');
    expect(giftHtml).toContain('Leo');
  });

  test('no horizontal overflow across all 4 pages', async ({ page }) => {
    for (const route of [
      '/',
      '/create',
      '/calendar',
      '/gift/JOLLY-8K3P9',
      '/blog',
      '/christmas-gift-box-for-kids-online',
    ]) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `Expected no horizontal overflow on ${route}`).toBe(false);
    }
  });
});
