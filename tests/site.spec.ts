import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import content from "../src/lib/content.json";
const routes = [
  "/",
  "/about-us/",
  "/services/",
  "/blog/",
  "/contact/",
  ...content.services.map((s) => `/${s.slug}/`),
  ...content.articles.map((a) => `/${a.slug}/`),
];
test("all public pages render without runtime errors or horizontal overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1"), route).toHaveCount(1);
    await expect(page.locator("main h1"), route).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      ),
      route,
    ).toBe(false);
  }
  expect(errors).toEqual([]);
  expect((await page.goto("/missing-page/"))?.status()).toBe(404);
});
test("service filters, search and FAQ accordion work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".services-grid .service-card")).toHaveCount(8);
  await page.getByRole("button", { name: "Your home", exact: true }).click();
  await expect(page.locator(".services-grid .service-card")).toHaveCount(3);
  await page
    .getByRole("button", { name: "Your wardrobe", exact: true })
    .click();
  await expect(page.locator(".services-grid .service-card")).toHaveCount(5);
  const wet = page.getByRole("button", {
    name: "What is Wet Cleaning?",
    exact: true,
  });
  await wet.click();
  await expect(wet).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".faq-item.is-open p")).toContainText(
    "water-based",
  );
  await wet.click();
  await expect(wet).toHaveAttribute("aria-expanded", "false");
  await page.goto("/services/");
  await page
    .getByRole("searchbox", { name: "Search services" })
    .fill("curtain");
  await expect(page.locator(".services-grid .service-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("unmatched-word");
  await expect(page.getByRole("status")).toContainText("No matching services");
});
test("navigation opens, closes and visits a service", async ({
  page,
}, info) => {
  await page.goto("/");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "Our services", exact: true }).click();
  await expect(page.locator("#services-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#services-menu")).toHaveCount(0);
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "Our services", exact: true }).click();
  await page
    .locator("#services-menu")
    .getByRole("link", { name: "Premium Garment Care", exact: true })
    .click();
  await expect(page).toHaveURL(/premium-garment-care/);
  await expect(page.locator("h1")).toHaveText("Premium Garment Care");
  await expect(page.locator(".main-nav")).not.toHaveClass(/open/);
});
test("service booking preselects care and builds an editable WhatsApp enquiry", async ({
  page,
}) => {
  await page.goto("/traditional-wear-care/");
  await page
    .locator("main")
    .getByRole("link", { name: "Book a service", exact: true })
    .click();
  await expect(page.locator("select[name=service]")).toHaveValue(
    "traditional-wear-care",
  );
  await page.getByRole("button", { name: "Prepare my enquiry" }).click();
  await expect(page.locator(".enquiry-ready")).toHaveCount(0);
  await page.getByLabel("Your name").fill("Test Customer");
  await page.getByLabel("Phone number").fill("9000000000");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Street address").fill("Test street, Chennai");
  await page.getByLabel("Your message").fill("Two silk sarees for care.");
  await page.getByRole("button", { name: "Prepare my enquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Your enquiry is ready." }),
  ).toBeVisible();
  const href = await page
    .getByRole("link", { name: "Continue on WhatsApp" })
    .getAttribute("href");
  expect(href).toContain("https://wa.me/919840772110?text=");
  expect(decodeURIComponent(href || "")).toContain("Traditional & Silk Care");
  await page.getByRole("button", { name: "Edit enquiry" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("Test Customer");
  await expect(page.getByLabel("Your message")).toHaveValue(
    "Two silk sarees for care.",
  );
});
test("representative pages pass automated accessibility checks", async ({
  page,
}) => {
  for (const route of ["/", "/contact/", "/premium-garment-care/", "/blog/"]) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
      route,
    ).toEqual([]);
  }
});
test("internal links, legacy redirects, and metadata are complete", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const links = await page
    .locator('a[href^="/"]')
    .evaluateAll((elements) => [
      ...new Set(
        elements.map(
          (e) =>
            (e as HTMLAnchorElement).getAttribute("href")!.split(/[?#]/)[0],
        ),
      ),
    ]);
  for (const link of links)
    expect((await request.get(link)).status(), link).toBe(200);
  for (const url of ["/home-01/", "/our-service/", "/category/laundry/"])
    expect((await request.get(url)).status(), url).toBe(200);
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  await expect(page.locator("link[rel=canonical]")).toHaveCount(1);
});
