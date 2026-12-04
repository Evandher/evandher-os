import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../../src/data/projects";
import { experiments } from "../../src/data/lab";
const readers = [
  "overview",
  "about",
  "experience",
  "projects",
  "services",
  "stack",
  "lab",
  "architecture",
  "contact",
  "resume",
  ...projects.map((p) => `projects/${p.slug}`),
  ...experiments.map((p) => `lab/${p.slug}`),
];

test("services opens as a desktop app with eight offers and a quote email", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  const app = page.locator('[data-app="services"]');
  await expect(app).toBeVisible();
  const reader = page.frameLocator('iframe[title="Services app content"]');
  await expect(
    reader
      .getByRole("region", { name: "Software engineering services" })
      .getByRole("article"),
  ).toHaveCount(8);
  await expect(
    reader.getByText("As a Full Stack Software Engineer", { exact: false }),
  ).toBeVisible();
  const quote = reader.getByRole("link", {
    name: "Request a quote",
    exact: true,
  });
  await expect(quote).toBeVisible();
  const href = await quote.getAttribute("href");
  expect(href).toBeTruthy();
  const email = new URL(href!);
  expect(email.protocol).toBe("mailto:");
  expect(email.pathname).toBe("evandher24@gmail.com");
  expect(email.searchParams.get("subject")).toBe("Project quote request");
  expect(email.searchParams.get("body")).toContain("Service needed:");
  await page
    .getByRole("button", { name: "Minimize Services", exact: true })
    .click();
  await page.locator('[data-dock-app="services"]').click();
  await expect(app).toBeVisible();
});

test("desktop opens apps without browser or hydration errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(
    page.getByRole("dialog", { name: "Welcome application", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Explore projects", exact: true })
    .click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(
    page
      .frameLocator('iframe[title="Projects app content"]')
      .getByRole("heading", { level: 1 }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("apps retain filters across focus, minimization and restoration", async ({
  page,
}) => {
  await page.goto("/projects");
  const frame = page.frameLocator('iframe[title="Projects app content"]');
  await frame
    .getByLabel("Category", { exact: true })
    .selectOption("Infrastructure");
  await expect(frame.getByRole("status")).toHaveText("1 project");
  await page.locator('[data-dock-app="terminal"]').click();
  await page.getByLabel("Terminal command", { exact: true }).fill("whoami");
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.getByRole("log")).toContainText("Evandher Abad");
  await page.locator('[data-dock-app="projects"]').click();
  await expect(frame.getByRole("status")).toHaveText("1 project");
  await page
    .getByRole("button", { name: "Minimize Projects", exact: true })
    .click();
  await expect(page.locator('[data-app="projects"]')).toBeHidden();
  await page.locator('[data-dock-app="projects"]').click();
  await expect(frame.getByLabel("Category", { exact: true })).toHaveValue(
    "Infrastructure",
  );
  await page
    .getByRole("button", { name: "Close Projects", exact: true })
    .click();
  await expect(page.locator('[data-app="projects"]')).toHaveCount(0);
});

test("terminal accepts guided commands and keeps unsafe text inert", async ({
  page,
}) => {
  await page.goto("/terminal");
  const input = page.getByLabel("Terminal command", { exact: true });
  for (const command of [
    "help",
    "<script>window.BAD=true</script>",
    "__proto__",
  ]) {
    await input.fill(command);
    await input.press("Enter");
  }
  await expect(page.getByRole("log")).toContainText(
    "Command not found: <script>",
  );
  expect(await page.evaluate(() => Object.hasOwn(window, "BAD"))).toBe(false);
  await input.fill("projects");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
  await page.locator('[data-dock-app="terminal"]').click();
  await expect(page.getByRole("log")).toContainText("Opening projects");
  await input.fill("clear");
  await input.press("Enter");
  await expect(page.getByRole("log")).toBeEmpty();
});

test("window movement, resizing, snapping and saved layout work", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Small screens show one full-size application.");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const win = page.locator('[data-app="welcome"]');
  const before = await win.boundingBox();
  await page
    .getByRole("button", { name: "Move Welcome window", exact: true })
    .focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(async () => (await win.boundingBox())!.x)
    .toBe(before!.x + 16);
  const width = (await win.boundingBox())!.width;
  await page
    .getByRole("button", { name: "Resize Welcome window", exact: true })
    .focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(async () => (await win.boundingBox())!.width)
    .toBe(width + 16);
  const title = page.locator('[data-app="welcome"] .window-title');
  const box = (await title.boundingBox())!;
  const x = (await win.boundingBox())!.x;
  await page.mouse.move(box.x + 20, box.y + 5);
  await page.mouse.down();
  await page.mouse.move(box.x + 60, box.y + 25, { steps: 5 });
  await page.mouse.up();
  await expect.poll(async () => (await win.boundingBox())!.x).toBe(x + 40);
  await page.getByLabel("Layout options for Welcome", { exact: true }).click();
  await page.getByRole("button", { name: "Snap left", exact: true }).click();
  await expect(win).toHaveClass(/mode-left/);
  await page
    .getByRole("button", { name: "Maximize Welcome", exact: true })
    .click();
  await expect(win).toHaveClass(/mode-maximized/);
  await page.reload();
  await expect(win).toHaveClass(/mode-maximized/);
  await page
    .getByRole("button", { name: "Restore Welcome", exact: true })
    .click();
  await expect(win).toHaveClass(/mode-normal/);
});

test("launcher and command palette support keyboard navigation and frame shortcuts", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Open applications", exact: true })
    .click();
  const launcher = page.getByRole("dialog", {
    name: "Applications",
    exact: true,
  });
  await expect(
    page.getByRole("textbox", { name: "Search applications" }),
  ).toBeFocused();
  await page
    .getByRole("textbox", { name: "Search applications" })
    .fill("experience");
  await launcher
    .getByRole("button", { name: /Experience Professional/ })
    .click();
  const frame = page.frameLocator('iframe[title="Experience app content"]');
  await expect(frame.getByRole("heading", { level: 1 })).toBeVisible();
  await frame.locator("body").click({ position: { x: 15, y: 15 } });
  await page.keyboard.press("Control+k");
  const palette = page.getByRole("dialog", {
    name: "Command palette",
    exact: true,
  });
  await expect(palette).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(palette).not.toBeVisible();
  await page
    .getByRole("button", { name: "Open command palette", exact: true })
    .click();
  const search = page.getByRole("combobox", {
    name: "Search pages, projects and commands",
  });
  await search.fill("MoneyFlow");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/moneyflow$/);
  await expect(
    page
      .frameLocator('iframe[title="Projects app content"]')
      .getByRole("heading", { level: 1 }),
  ).toHaveText("MoneyFlow");
});

test("theme syncs to apps and persists; show desktop and reset are usable", async ({
  page,
}) => {
  await page.goto("/projects");
  const frame = page.frameLocator('iframe[title="Projects app content"]');
  await expect(frame.getByRole("heading", { level: 1 })).toBeVisible();
  await page
    .getByRole("button", { name: "Open Settings", exact: true })
    .first()
    .click();
  await page.getByRole("button", { name: "Light theme", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(frame.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("button", { name: "Show desktop", exact: true })
    .first()
    .click();
  await expect(page.locator(".os-window:visible")).toHaveCount(0);
  await page.locator('[data-dock-app="settings"]').click();
  await page
    .getByRole("button", { name: "Reset desktop", exact: true })
    .click();
  await expect(page.locator(".os-window")).toHaveCount(0);
});

test("reader routes render factual content, filters, printing and real 404s", async ({
  page,
}) => {
  await page.goto("/apps/projects");
  await page
    .getByLabel("Category", { exact: true })
    .selectOption("Infrastructure");
  await page.getByLabel("Technology", { exact: true }).selectOption("Python");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await page.getByLabel("Status", { exact: true }).selectOption("Implemented");
  await expect(
    page.getByText("No projects match these filters."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("4 projects");
  await page.goto("/apps/projects/moneyflow");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("MoneyFlow");
  await expect(
    page.getByText("GeneXus and WorkWithPlus", { exact: true }),
  ).toBeVisible();
  await page.goto("/apps/resume");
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
  for (const path of [
    "/not-a-route",
    "/projects/unknown",
    "/lab/unknown",
    "/apps/projects/unknown",
  ]) {
    expect((await page.goto(path))?.status()).toBe(404);
  }
});

test("every public app and reader resolves; reader links remain valid", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  const links = new Set<string>();
  for (const route of readers) {
    expect((await request.get(`/${route}`)).status()).toBe(200);
    expect((await page.goto(`/apps/${route}`))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    for (const link of await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")!)))
      links.add(link);
  }
  for (const href of links)
    expect((await request.get(href)).status(), href).toBe(200);
});

test("WCAG scans cover content and desktop in both themes", async ({
  page,
}) => {
  test.setTimeout(180000);
  for (const theme of ["dark", "light"]) {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    for (const path of [
      "/",
      "/terminal",
      "/settings",
      ...readers.map((route) => `/apps/${route}`),
    ]) {
      await page.goto(path);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations, `${theme} ${path}`).toEqual([]);
    }
  }
});

test("desktop and app readers fit all target widths", async ({
  page,
  isMobile,
}, info) => {
  test.skip(isMobile, "The desktop project exercises all six widths.");
  test.setTimeout(120000);
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await expect(page.locator('[data-app="welcome"]')).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({ path: info.outputPath(`desktop-${width}.png`) });
    for (const route of [
      "projects",
      "services",
      "about",
      "architecture",
      "resume",
    ]) {
      await page.goto(`/apps/${route}`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} ${width}`,
      ).toBe(true);
      if (route === "services")
        await page.screenshot({
          path: info.outputPath(`services-${width}.png`),
          fullPage: true,
        });
    }
  }
});
