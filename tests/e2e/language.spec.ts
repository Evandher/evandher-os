import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("language switches across open apps without resetting filters and persists", async ({
  page,
}) => {
  await page.goto("/projects");
  const projects = page.frameLocator('iframe[title="Projects app content"]');
  await projects
    .getByLabel("Category", { exact: true })
    .selectOption("Infrastructure");
  await projects.locator("html").evaluate((node) => {
    node.setAttribute("data-language-session", "retained");
  });
  await page.getByRole("button", { name: "Español", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  const spanish = page.frameLocator('iframe[title="Contenido de Proyectos"]');
  await expect(spanish.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    spanish.getByRole("option", { name: "Todas las categorías", exact: true }),
  ).toHaveCount(1);
  await expect(spanish.getByLabel("Categoría", { exact: true })).toHaveValue(
    "Infrastructure",
  );
  await expect(spanish.getByRole("status")).toHaveText("1 proyecto");
  await expect(spanish.locator("html")).toHaveAttribute(
    "data-language-session",
    "retained",
  );
  await page.locator('[data-dock-app="services"]').click();
  const services = page.frameLocator('iframe[title="Contenido de Servicios"]');
  await expect(services.getByRole("heading", { level: 1 })).toHaveText(
    "Construyamos lo que tu negocio necesita.",
  );
  await expect(services.getByRole("article")).toHaveCount(8);
  const quote = await services
    .getByRole("link", { name: "Solicitar una cotización", exact: true })
    .getAttribute("href");
  const url = new URL(quote!);
  expect(url.pathname).toBe("evandher24@gmail.com");
  expect(url.searchParams.get("subject")).toBe(
    "Solicitud de cotización de proyecto",
  );
  expect(url.searchParams.get("body")).toContain("Servicio que necesito:");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Español", exact: true }).first(),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page
      .frameLocator('iframe[title="Contenido de Servicios"]')
      .getByRole("heading", { level: 1 }),
  ).toHaveText("Construyamos lo que tu negocio necesita.");
  await page
    .getByRole("button", { name: "English", exact: true })
    .first()
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page
      .frameLocator('iframe[title="Services app content"]')
      .getByRole("heading", { level: 1 }),
  ).toHaveText("Let’s build what your business needs.");
});

test("Spanish content includes MDX, resume, command search and terminal", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem("evandher-language", "es"),
  );
  await page.goto("/apps/projects/moneyflow");
  await expect(
    page.getByRole("heading", { name: "Arquitectura técnica", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("GeneXus y WorkWithPlus", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("El alcance documentado incluye", { exact: false }),
  ).toBeVisible();
  await page.goto("/apps/resume");
  await expect(
    page.getByRole("button", { name: "Imprimir / Guardar como PDF" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Actualmente en preparación; certificación aún no obtenida",
      { exact: false },
    ),
  ).toBeVisible();
  await page.goto("/");
  await page
    .getByRole("button", { name: "Abrir paleta de comandos", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Buscar páginas, proyectos y comandos" })
    .fill("servicios");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/services$/);
  await page.locator('[data-dock-app="terminal"]').click();
  const input = page.getByRole("textbox", {
    name: "Comando de terminal",
    exact: true,
  });
  await input.fill("ayuda");
  await input.press("Enter");
  await expect(page.getByRole("log")).toContainText("Comandos disponibles");
  await input.fill("proyectos");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
});

test("Spanish pages fit mobile and pass accessibility checks in both themes", async ({
  page,
}, info) => {
  test.setTimeout(180000);
  await page.addInitScript(() =>
    localStorage.setItem("evandher-language", "es"),
  );
  const paths = [
    "/",
    "/settings",
    "/terminal",
    "/apps/overview",
    "/apps/about",
    "/apps/experience",
    "/apps/services",
    "/apps/projects",
    "/apps/stack",
    "/apps/architecture",
    "/apps/contact",
    "/apps/resume",
    "/apps/lab",
    "/apps/projects/amirra",
    "/apps/projects/moneyflow",
    "/apps/projects/pi-control-center",
    "/apps/projects/evandher-os",
    "/apps/lab/voidnova-os",
    "/apps/lab/raspberry-pi",
    "/apps/lab/esp32",
    "/apps/lab/ai-engineering",
  ];
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const theme of ["dark", "light"]) {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", "es");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      ).toBe(true);
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze()
        ).violations,
        `${theme} ${path}`,
      ).toEqual([]);
      if (path === "/apps/services" || path === "/")
        await page.screenshot({
          path: info.outputPath(
            `spanish-${theme}-${path === "/" ? "desktop" : "services"}.png`,
          ),
          fullPage: true,
        });
    }
  }
  expect(errors).toEqual([]);
});
