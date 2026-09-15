import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  navLinks,
  personalInfo,
  sections,
  upcomingArticles,
} from "../src/data/portfolio-data";

const gotoHome = async (page: Page) => {
  await page.goto("/");
  // Index mounts every section immediately and gates them behind a splash
  // overlay for a few seconds; wait until it fully unmounts so it cannot
  // intercept clicks or inflate heading counts.
  await expect(page.locator("section#home")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("Loading")).toBeHidden({ timeout: 15_000 });
};

// Site-wide CSS uses smooth scrolling, so navigation clicks animate rather
// than jump. Under parallel worker load the animation can outlast a bare
// toBeInViewport timeout, so wait until the target actually intersects the
// viewport before asserting.
const waitForSectionInView = async (page: Page, selector: string) => {
  await page.waitForFunction(
    (sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    },
    selector,
    { timeout: 15_000 },
  );
};

test("homepage loads, the splash screen clears itself, and the hero shows the owner's name", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Loading")).toBeVisible();
  await expect(page.getByText("Loading")).toBeHidden({ timeout: 15_000 });
  await expect(page.locator("section#home")).toBeVisible();

  const h1 = page.locator("h1");
  await expect(h1).toHaveCount(1);
  const [first, ...rest] = personalInfo.name.split(" ");
  await expect(h1).toContainText(first.toUpperCase());
  await expect(h1).toContainText(rest.join(" ").toUpperCase());
});

test("homepage loads with no console errors and no failed requests", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(
      `${request.url()} :: ${request.failure()?.errorText ?? "unknown"}`,
    );
  });

  await gotoHome(page);
  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});

test("floating dock navigates to every declared section", async ({ page }) => {
  // Ten sequential smooth-scroll navigations can outlast the default 30s
  // budget under parallel worker load.
  test.setTimeout(60_000);
  await gotoHome(page);
  const dock = page.getByRole("navigation", {
    name: "Floating section navigation dock",
  });
  await expect(dock).toBeVisible();
  for (const section of sections) {
    // Move the pointer away first so a tooltip left over from the previous
    // button's hover cannot intercept this click.
    await page.mouse.move(0, 0);
    await dock
      .getByRole("button", { name: `Navigate to ${section.label}` })
      .click();
    await waitForSectionInView(page, `section#${section.id}`);
    await expect(page.locator(`section#${section.id}`)).toBeInViewport();
  }
});

test("dock active indicator follows the scroll position", async ({ page }) => {
  await gotoHome(page);
  await page.evaluate(() => {
    document.querySelector("#projects")?.scrollIntoView();
  });
  await waitForSectionInView(page, "section#projects");
  const projectsButton = page.getByRole("button", {
    name: "Navigate to Projects",
  });
  await expect(projectsButton).toHaveClass(/scale-105/);
  await expect(projectsButton).toHaveClass(/bg-primary/);
});

test("theme toggle flips dark/light and persists across reload", async ({
  page,
}) => {
  await gotoHome(page);
  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);

  const toggle = page.getByRole("button", { name: /switch to/i });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(html).toHaveClass(/light/);
  await expect(html).not.toHaveClass(/dark/);

  await page.reload();
  await expect(page.locator("section#home")).toBeVisible({ timeout: 15_000 });
  await expect(html).toHaveClass(/light/);
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toBeVisible();
});

test.describe("mobile viewport", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("dock is hidden, hamburger opens a menu with every navLinks entry, and tapping navigates + closes", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await gotoHome(page);

    await expect(
      page.getByRole("navigation", {
        name: "Floating section navigation dock",
      }),
    ).toBeHidden();

    const toggle = page.getByRole("button", { name: "Toggle menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();

    const menu = page.locator("header div.animate-snap-in");
    await expect(menu).toBeVisible();
    for (const link of navLinks) {
      await expect(
        menu.getByRole("link", { name: link.label, exact: true }),
      ).toBeVisible();
    }

    await menu.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(menu).toBeHidden();
    await waitForSectionInView(page, "section#projects");
    await expect(page.locator("section#projects")).toBeInViewport();
  });
});

test("/blog renders the upcoming articles and the back link returns home", async ({
  page,
}) => {
  await page.goto("/blog");
  for (const article of upcomingArticles) {
    await expect(page.getByText(article.title)).toBeVisible();
  }
  await page.getByRole("link", { name: /back to portfolio/i }).click();
  await expect(page).toHaveURL("http://localhost:4173/");
});

test("/blog/anything redirects to /blog", async ({ page }) => {
  await page.goto("/blog/anything");
  await expect(page).toHaveURL(/\/blog\/?$/);
  await expect(
    page.getByRole("heading", { name: /research essays/i }),
  ).toBeVisible();
});

test("/totally-missing renders the 404 page", async ({ page }) => {
  await page.goto("/totally-missing");
  await expect(
    page.getByRole("heading", { name: /page not found/i }),
  ).toBeVisible();
});

test("external links carry the expected href, target and rel", async ({
  page,
}) => {
  await gotoHome(page);

  const checkLinks = async (locator: Locator, expectedHref: string) => {
    const links = await locator.all();
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      await expect(link).toHaveAttribute("href", expectedHref);
      await expect(link).toHaveAttribute("target", "_blank");
      expect(await link.getAttribute("rel")).toContain("noopener");
    }
  };

  await checkLinks(
    page.getByRole("link", { name: "GitHub", exact: true }),
    personalInfo.github,
  );
  await checkLinks(
    page.getByRole("link", { name: "LinkedIn", exact: true }),
    personalInfo.linkedin,
  );
  await checkLinks(
    page.getByRole("link", { name: /resume/i }),
    personalInfo.resume,
  );
});

test("End key reaches contact and Home returns to the hero", async ({
  page,
}) => {
  await gotoHome(page);
  // The hook ignores keys typed into inputs/editable elements, so blur
  // whatever has focus to guarantee the keydown target is <body>.
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
  });
  await page.keyboard.press("End");
  await expect(page.locator("section#contact")).toBeInViewport({
    timeout: 10_000,
  });
  await page.keyboard.press("Home");
  await expect(page.locator("section#home")).toBeInViewport({ timeout: 10_000 });
});

test("accessibility sanity: img alt, labelled icon buttons, single h1, no skipped heading levels", async ({
  page,
}) => {
  await gotoHome(page);

  expect(await page.locator("img:not([alt])").count()).toBe(0);

  const buttons = await page.locator("button").all();
  for (const button of buttons) {
    const text = ((await button.textContent()) ?? "").trim();
    const hasIcon = (await button.locator("svg").count()) > 0;
    if (text === "" && hasIcon) {
      await expect(button).toHaveAttribute("aria-label", /.+/);
    }
  }

  expect(await page.locator("h1").count()).toBe(1);

  const levels = await page
    .locator("h1,h2,h3,h4,h5,h6")
    .evaluateAll((els) => els.map((el) => Number(el.tagName.slice(1))));
  expect(levels.length).toBeGreaterThan(0);
  for (let i = 1; i < levels.length; i++) {
    expect(
      levels[i],
      `heading ${levels[i]} skips a level after ${levels[i - 1]}`,
    ).toBeLessThanOrEqual(levels[i - 1] + 1);
  }
});
