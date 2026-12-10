import { test, expect } from '@playwright/test';

test.describe('JOLLYCO 4-Page E2E & SEO', () => {
  test.beforeEach(async ({ context }) => {
    await context.route('https://pagead2.googlesyndication.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: '' })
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

    await page.getByLabel("Child's First Name").fill('Chloe');
    await page.getByLabel('From').fill('Grandpa Joe');
    await page.getByLabel('Holiday postcard message').fill('Have a magical Christmas morning!');
    await page.getByRole('button', { name: /WRAP & CREATE GIFT LINK/i }).click();

    await expect(page.getByText(/Gift Box wrapped for Chloe!/i)).toBeVisible({ timeout: 10_000 });
    const linkInput = page.getByLabel('Dedicated gift link');
    await expect(linkInput).toHaveValue(/\/gift\/JOLLY-[A-Z0-9]{5}$/);
    const giftUrl = await linkInput.inputValue();

    await page.getByRole('button', { name: /COPY GIFT LINK/i }).click();
    await expect(page.getByRole('button', { name: /LINK COPIED!/i })).toBeVisible();
    const copiedUrl = await page.evaluate(() => navigator.clipboard.readText());
    expect(copiedUrl).toBe(giftUrl);

    const receiverPage = await context.newPage();
    await receiverPage.goto(copiedUrl);
    await expect(receiverPage.getByRole('heading', { name: /MERRY CHRISTMAS, CHLOE!/i })).toBeVisible();
    await expect(receiverPage.getByText(/Wrapped with love by Grandpa Joe/i)).toBeVisible();
    await expect(receiverPage.getByText(/Have a magical Christmas morning!/i)).toBeVisible();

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
    await expect(page.getByText(/Today's Special Drop — Dec 9/i)).toBeVisible();
  });

  test('/sitemap.xml and server-side SEO meta tags match rules', async ({ request }) => {
    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemap = await sitemapRes.text();
    expect(sitemap).toContain('/create');
    expect(sitemap).toContain('/calendar');
    expect(sitemap).not.toContain('/gift/');

    const createHtml = await (await request.get('/create')).text();
    expect(createHtml).toContain('index, follow');

    const calendarHtml = await (await request.get('/calendar')).text();
    expect(calendarHtml).toContain('index, follow');

    const giftHtml = await (await request.get('/gift/JOLLY-8K3P9')).text();
    expect(giftHtml).toContain('noindex, nofollow');
    expect(giftHtml).toContain('Leo');
  });

  test('no horizontal overflow across all 4 pages', async ({ page }) => {
    for (const route of ['/', '/create', '/calendar', '/gift/JOLLY-8K3P9']) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `Expected no horizontal overflow on ${route}`).toBe(false);
    }
  });
});
