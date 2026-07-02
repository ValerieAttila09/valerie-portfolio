import { test, expect } from "@playwright/test";

test.describe("Portfolio Navigation", () => {
  test("should load English home page", async ({ page }) => {
    await page.goto("/en/");
    await expect(page).toHaveTitle(/Ari Wibowo/);
  });

  test("should load Indonesian home page", async ({ page }) => {
    await page.goto("/id/");
    await expect(page).toHaveTitle(/Ari Wibowo/);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
  });

  test("should redirect / to /en/", async ({ page }) => {
    await page.goto("/");
    expect(page.url()).toContain("/en/");
  });

  test("should navigate between language versions", async ({ page }) => {
    await page.goto("/en/works/");
    // Look for language switcher button
    const idButton = page.locator('button:has-text("Indonesia")');
    if (await idButton.isVisible()) {
      await idButton.click();
      expect(page.url()).toContain("/id/works/");
    }
  });
});

test.describe("Entrance Animation", () => {
  test("should not play entrance animation on subsequent loads", async ({ page, context }) => {
    // First visit - animation should play
    await page.goto("/en/");
    const entrance = page.locator('[data-entrance-name]');
    const hasEntrance = await entrance.isVisible({ timeout: 1000 }).catch(() => false);

    // Second visit in same session - animation should skip due to sessionStorage
    await page.reload();
    const entranceSecond = page.locator('[data-entrance-name]');
    const hasEntranceSecond = await entranceSecond.isVisible({ timeout: 500 }).catch(() => false);
    expect(hasEntranceSecond).toBe(false);
  });

  test("should respect prefers-reduced-motion", async ({ browser }) => {
    const context = await browser.createContext({
      reducedMotion: "reduce"
    });
    const page = await context.newPage();
    await page.goto("/en/");

    const entrance = page.locator('[data-entrance-name]');
    const hasEntrance = await entrance.isVisible({ timeout: 500 }).catch(() => false);
    expect(hasEntrance).toBe(false);

    await context.close();
  });
});

test.describe("Contact Form", () => {
  test("should display contact section on home page", async ({ page }) => {
    await page.goto("/en/");
    const contactForm = page.locator('form');
    await expect(contactForm).toBeVisible();
  });

  test("should have required form inputs", async ({ page }) => {
    await page.goto("/en/");
    await expect(page.locator('input[type="text"]')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('textarea')).toBeVisible();
  });

  test("should display Indonesian form labels", async ({ page }) => {
    await page.goto("/id/");
    await expect(page.locator('label:has-text("Nama")')).toBeVisible();
    await expect(page.locator('label:has-text("Email")')).toBeVisible();
  });
});

test.describe("Responsive Design", () => {
  test("should render editorial grid on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/");
    const grid = page.locator(".editorial-grid");
    await expect(grid).toBeVisible();
  });

  test("should render mobile layout", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/en/");
    await expect(page).toHaveTitle(/Ari Wibowo/);
  });
});

test.describe("SEO and Meta Tags", () => {
  test("should have canonical tags", async ({ page }) => {
    await page.goto("/en/");
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", /en/);
  });

  test("should have hreflang alternate links", async ({ page }) => {
    await page.goto("/en/");
    const hrefLangEn = page.locator('link[rel="alternate"][hreflang="en"]');
    const hrefLangId = page.locator('link[rel="alternate"][hreflang="id"]');
    await expect(hrefLangEn).toBeVisible();
    await expect(hrefLangId).toBeVisible();
  });

  test("should have Open Graph meta tags", async ({ page }) => {
    await page.goto("/en/");
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toBeVisible();
  });
});
