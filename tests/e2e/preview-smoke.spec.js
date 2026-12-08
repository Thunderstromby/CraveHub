import { expect, test } from "@playwright/test";

// Toolchain smoke checks against the localhost Stitch preview that already exists.
// These verify the Playwright configuration, not application features (none are implemented yet).
const screens = [
  ["P01 Home", "cravehub_home_p01/code.html"],
  ["P02 Explore", "cravehub_explore_p02/code.html"],
  ["P04 Food details", "cravehub_food_details_p04/code.html"],
  ["P18 Admin overview", "cravehub_admin_overview_p18/code.html"],
  ["P20 Cuisines", "cravehub_cuisines_p20/code.html"],
];

test("preview index links all 28 screens", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.locator("a.card")).toHaveCount(28);
  await expect(page.getByText("Customer-facing screens")).toBeVisible();
  await expect(page.getByText("Administrator screens")).toBeVisible();
});

for (const [label, href] of screens) {
  test(`${label} loads with working local images`, async ({ page }) => {
    const pageErrors = [];
    const failedImageRequests = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      if (request.resourceType() === "image")
        failedImageRequests.push(request.url());
    });

    const response = await page.goto(`/${href}`, {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status()).toBe(200);
    await page.waitForFunction(
      () => Array.from(document.images).every((image) => image.complete),
      null,
      { timeout: 20000 },
    );

    const audit = await page.evaluate(() => ({
      total: document.images.length,
      broken: Array.from(document.images).filter(
        (image) => !image.complete || image.naturalWidth === 0,
      ).length,
      googleRefs: Array.from(document.images).filter((image) =>
        /googleusercontent/.test(image.getAttribute("src") || ""),
      ).length,
    }));

    expect(audit.total).toBeGreaterThan(0);
    expect(audit.broken).toBe(0);
    expect(audit.googleRefs).toBe(0);
    expect(failedImageRequests).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}
