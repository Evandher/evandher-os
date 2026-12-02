import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../../src/data/projects";
import { experiments } from "../../src/data/lab";
import { getContactLinks } from "../../src/config/site";

async function chooseTheme(page: Page, theme: "Dark" | "Light" | "System") {
  const button = page.getByRole("button", {
    name: theme + " theme",
    exact: true,
  });
  if (!(await button.isVisible()))
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .click();
  await button.click();
  const mobile = page.getByRole("dialog", {
    name: "Workspace navigation",
    exact: true,
  });
  if (await mobile.isVisible())
    await page
      .getByRole("button", { name: "Close navigation", exact: true })
      .click();
}

test("home renders without console or hydration errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "I engineer software",
  );
  await page
    .getByRole("link", { name: "Explore my work", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/projects$/);
  expect(errors).toEqual([]);
});

test("desktop and mobile navigation reach the experience page", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile)
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .click();
  const nav = page.getByRole("navigation", {
    name: isMobile ? "Mobile navigation" : "Main navigation",
    exact: true,
  });
  await nav.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Where software meets business.",
  );
  if (isMobile)
    await expect(
      page.getByRole("dialog", { name: "Workspace navigation", exact: true }),
    ).toBeHidden();
});

test("filters combine and can be reset", async ({ page }) => {
  await page.goto("/projects");
  await page
    .getByLabel("Category", { exact: true })
    .selectOption("Infrastructure");
  await page.getByLabel("Technology", { exact: true }).selectOption("Python");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await expect(
    page.getByRole("heading", { name: /Pi Control Center/ }),
  ).toBeVisible();
  await page.getByLabel("Status", { exact: true }).selectOption("Implemented");
  await expect(
    page.getByText("No projects match these filters."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("4 projects");
});

test("sidebar preference persists and compact navigation has keyboard tooltips", async ({
  page,
  isMobile,
}) => {
  test.skip(
    isMobile,
    "Sidebar collapse is a desktop preference; mobile uses a dialog.",
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-sidebar",
    "collapsed",
  );
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Expand sidebar", exact: true }),
  ).toBeVisible();
  const link = page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Projects", exact: true });
  await link.focus();
  await expect(
    page.getByRole("tooltip", { name: "Projects", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  await link.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
  await expect(link).toHaveAttribute("aria-current", "page");
  await page
    .getByRole("button", { name: "Expand sidebar", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-sidebar",
    "expanded",
  );
});

test("workspace breadcrumbs and Panama clock reflect real route and timezone", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-12-01T17:34:56Z") });
  await page.goto("/projects/moneyflow");
  const breadcrumb = page.getByRole("navigation", {
    name: "Workspace breadcrumb",
  });
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
    "MoneyFlow",
  );
  await expect(page.locator(".panama-clock time")).toHaveText("12:34:56");
  await page.clock.runFor(1000);
  await expect(page.locator(".panama-clock time")).toHaveText("12:34:57");
});

test("sidebar search opens the single palette with correct focus", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile)
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .click();
  await page
    .getByRole("button", { name: "Search workspace", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Command palette", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("combobox")).toBeFocused();
  await page.getByRole("combobox").fill("System Architecture");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/architecture$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Inside this workspace.",
  );
});

test("mobile navigation contains focus and closes with Escape", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Mobile dialog behavior.");
  await page.goto("/");
  const trigger = page.getByRole("button", {
    name: "Open navigation",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog", {
    name: "Workspace navigation",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  for (let index = 0; index < 18; index++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("command palette searches, handles keyboard selection, Escape and focus", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.focus();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  await expect(dialog).toBeVisible();
  const input = page.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("MoneyFlow");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/moneyflow$/);
  await trigger.click();
  await input.fill("no-such-command");
  await expect(page.getByRole("status")).toContainText("No matching commands");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("theme persists and the palette can change it", async ({ page }) => {
  await page.goto("/");
  await chooseTheme(page, "Light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.getByRole("combobox").fill("Dark theme");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await chooseTheme(page, "System");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("contact uses configured channels and never simulates sending", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.locator("form")).toHaveCount(0);
  const links = getContactLinks();
  for (const link of links)
    await expect(
      page.getByRole("link", { name: new RegExp(link.label) }).first(),
    ).toHaveAttribute("href", link.href);
  if (links.length === 0)
    await expect(page.getByText("Contact channels coming soon.")).toBeVisible();
  await expect(page.locator('a[href="#"], a[href="mailto:"]')).toHaveCount(0);
});

test("résumé offers browser printing and print-safe content", async ({
  page,
}) => {
  await page.goto("/resume");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Evandher Abad",
  );
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.printCalled = "true";
    };
  });
  await page.getByRole("button", { name: "Print / Save as PDF" }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-print-called",
    "true",
  );
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(
    page.getByRole("heading", { name: "Professional experience", exact: true }),
  ).toBeVisible();
});

test("unknown routes and unknown content show a real 404", async ({ page }) => {
  for (const path of ["/not-a-route", "/projects/unknown", "/lab/unknown"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "A path still",
    );
  }
});

test("all public routes render, internal links resolve and no browser errors occur", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  const internalLinks = new Set<string>();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const routes = [
    "/",
    "/about",
    "/projects",
    "/experience",
    "/lab",
    "/contact",
    "/resume",
    "/stack",
    "/architecture",
    ...projects.map((item) => `/projects/${item.slug}`),
    ...experiments.map((item) => `/lab/${item.slug}`),
  ];
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")!)))
      internalLinks.add(href);
  }
  for (const href of internalLinks)
    expect((await request.get(href)).status(), href).toBe(200);
  expect(errors).toEqual([]);
});

test("content detail pages expose factual case-study structure", async ({
  page,
}) => {
  await page.goto("/projects/moneyflow");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("MoneyFlow");
  await expect(
    page.getByRole("heading", { name: "Technical architecture", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("GeneXus and WorkWithPlus", { exact: true }),
  ).toBeVisible();
  await page.goto("/lab/voidnova-os");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Voidnova OS",
  );
  await expect(
    page.getByRole("heading", { name: "Notebook status" }),
  ).toBeVisible();
});

test("automated WCAG scans cover every page in both themes", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const routes = [
    "/",
    "/about",
    "/projects",
    "/experience",
    "/lab",
    "/contact",
    "/resume",
    "/stack",
    "/architecture",
    ...projects.map((item) => `/projects/${item.slug}`),
    ...experiments.map((item) => `/lab/${item.slug}`),
  ];
  for (const theme of ["dark", "light"]) {
    await page.goto("/");
    await chooseTheme(page, theme === "dark" ? "Dark" : "Light");
    for (const route of routes) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations, `${theme} ${route}`).toEqual([]);
    }
    await page.getByRole("button", { name: "Open command palette" }).click();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze()
      ).violations,
      `${theme} palette`,
    ).toEqual([]);
    await page.keyboard.press("Escape");
  }
});

test("responsive layouts fit all requested widths", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "The desktop Chromium project checks all viewport widths.",
  );
  test.setTimeout(120_000);
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/projects",
      "/about",
      "/experience",
      "/lab",
      "/contact",
      "/resume",
      "/stack",
      "/architecture",
      "/projects/pi-control-center",
      "/lab/voidnova-os",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${route} at ${width}px`,
      ).toBe(true);
    }
    await page.goto("/");
    await page.screenshot({
      path: testInfo.outputPath(`home-${width}.png`),
      fullPage: true,
    });
  }
});
