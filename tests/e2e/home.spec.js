import { expect, test } from "@playwright/test";

// P01 Home — verifies the approved design is rendered by Django without redesign.
test.describe("P01 Home", () => {
  test("renders approved structure and local assets", async ({ page }) => {
    const failed = [];
    page.on("requestfailed", (request) => failed.push(`${request.url()} ${request.failure()?.errorText}`));

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText("Everything You Crave,");
    await expect(page.locator(".primary-nav")).toHaveCount(1);
    await expect(page.locator(".mobile-nav")).toHaveCount(1);
    await expect(page.getByRole("search")).toBeVisible();
    await expect(page.locator("img")).toHaveCount(15);

    const audit = await page.evaluate(() => ({
      broken: Array.from(document.images)
        .filter((i) => i.loading !== "lazy" || i.naturalWidth > 0)
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.src),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      headingFont: getComputedStyle(document.querySelector("h1")).fontFamily,
      external: Array.from(document.images).filter((i) => /^https?:/.test(i.getAttribute("src") || "")).length,
    }));
    expect(audit.broken).toEqual([]);
    expect(audit.external).toBe(0);
    expect(audit.overflow).toBeLessThanOrEqual(2);
    expect(audit.bodyBg).toBe("rgb(245, 239, 229)");
    expect(audit.headingFont).toContain("Playfair Display");
    expect(failed).toEqual([]);
  });

  test("keeps the shared shell and section order", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator(".primary-nav");
    await expect(nav.locator("a").first()).toHaveAttribute("aria-current", "page");
    await expect(nav.locator("a")).toHaveCount(3);
    await expect(page.locator(".brand img")).toBeVisible();
    await expect(page.locator("#explore")).toBeVisible();
    await expect(page.locator("#featured-restaurants")).toBeVisible();
    await expect(page.locator("#featured-foods")).toBeVisible();
    await expect(page.locator("#offers")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.locator(".skip-link")).toHaveCount(1);
  });

  test("uses the mobile bottom navigation at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator(".mobile-nav")).toBeVisible();
    await expect(page.locator(".primary-nav")).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(2);
  });

  test("uses the centered desktop navigation at 1440px", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator(".primary-nav")).toBeVisible();
    await expect(page.locator(".mobile-nav")).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(2);
  });
});
