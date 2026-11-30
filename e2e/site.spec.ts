import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/experience", "/content", "/contact"];

// The menu needs the page's JavaScript: right after a navigation the first
// click can land before hydration, so keep clicking until it opens.
async function openLanguage(page: Page) {
  const button = page.getByRole("button", { name: /^(Idioma|Language), / });
  await expect(async () => {
    if ((await button.getAttribute("aria-expanded")) !== "true") {
      await button.click();
    }
    await expect(button).toHaveAttribute("aria-expanded", "true", { timeout: 500 });
  }).toPass({ timeout: 10_000 });
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test("reads the home as one page and switches language without a prefix in Portuguese", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Felipe Sales" })).toBeAttached();
  await expect(page.getByText("Fundador da Família Católica.")).toBeVisible();
  await expect(page.getByText("Desenvolvedor na Sua Música.")).toBeVisible();
  const nav = page.getByRole("navigation");
  for (const [name, id] of [
    ["Experiência", "experience"],
    ["Conteúdo", "content"],
    ["Contato", "contact"],
  ]) {
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport({ timeout: 10_000 });
  }
  await expect(page.getByRole("heading", { name: "Contato" })).toBeVisible();

  await page.goto("/contact");
  await expect(page.getByRole("link", { name: "English" })).toBeHidden();
  await openLanguage(page);
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.getByRole("heading", { name: "Contact" })).toBeVisible();
  await openLanguage(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: "Español" })).toBeHidden();
  await openLanguage(page);
  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\/contact$/);
  await openLanguage(page);
  await page.getByRole("link", { name: "Português" }).click();
  await expect.poll(() => new URL(page.url()).pathname).toBe("/contact");
});

test("serves the main sentence in the html and describes each url", async ({
  request,
}) => {
  const home = await request.get("/");
  const html = await home.text();
  expect(html).toContain("Sua Música");
  expect(html).toContain('rel="canonical"');
  expect(html).toMatch(/hreflang="en"/i);
  expect(html).toContain('"@type":"Person"');
  expect(html).toContain('"@type":"ProfilePage"');
  expect(html).toContain("https://felipecastrosales.com/og/pt.png");
  expect(html).toContain('name="twitter:card" content="summary_large_image"');

  for (const path of ["/", "/experience", "/en/content", "/es/experience", "/contact"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toMatch(/<title>[^<]+<\/title>/);
    expect(body).toContain('name="description"');
    expect(body).toContain('rel="canonical"');
    expect(body).toContain('property="og:image"');
    expect(body).toContain('application/ld+json');
  }
});

test("sends the Portuguese prefix to the unprefixed path for good", async ({
  request,
}) => {
  for (const [from, to] of [
    ["/pt", "/"],
    ["/pt/contact", "/contact"],
    ["/pt/experience?x=1", "/experience?x=1"],
  ]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    const location = new URL(response.headers()["location"], "http://x");
    expect(location.pathname + location.search).toBe(to);
  }

  const portal = await request.get("/ptx", { maxRedirects: 0 });
  expect(portal.status()).not.toBe(308);
});

test("lists twelve urls in the sitemap and misses an unknown address", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(12);
  await page.goto("/en/does-not-exist");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("keeps a phone width on the page and the contact fields readable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of pages) {
    await page.goto(path);
    await expectNoHorizontalScroll(page);
  }

  await page.goto("/contact");
  const size = await page
    .locator("input[name='email']")
    .evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize));
  expect(size).toBeGreaterThanOrEqual(16);
  await page.locator("input[name='name']").focus();
  await expect(page.locator("input[name='name']")).toBeFocused();
});

test("points the profile row at the four public profiles", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/felipecastrosales",
  );
  await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://linkedin.com/in/felipecastrosales",
  );
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveAttribute(
    "href",
    "https://instagram.com/felipecastrosales",
  );
  await expect(footer.getByRole("link", { name: "YouTube" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/@felipecastrosales",
  );
  await expect(footer.getByRole("link", { name: "Discord" })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Medium" })).toHaveCount(0);
});

test("explains invalid contact fields in the page language", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Preencha o nome.")).toBeVisible();
  await expect(page.getByText("Preencha o e-mail.")).toBeVisible();
  await expect(page.getByText("Preencha o assunto.")).toBeVisible();
  await expect(page.getByText("Preencha a mensagem.")).toBeVisible();

  await page.locator("input[name='name']").fill("Al");
  await page.locator("input[name='email']").fill("felipe");
  await page.locator("input[name='subject']").fill("Oi");
  await page.locator("textarea[name='message']").fill("curta");
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Use um nome maior.")).toBeVisible();
  await expect(page.getByText("Use um e-mail válido.")).toBeVisible();

  await page.goto("/en/contact");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Enter a name.")).toBeVisible();
});

test("shows the result of sending a message", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    const body = route.request().postDataJSON() as { name?: string };
    const status = body.name === "Lotado" ? 429 : body.name === "Negado" ? 401 : body.name === "Quebrou" ? 500 : 200;
    const code = status === 429 ? "tooMany" : status === 401 ? "unauthorized" : status === 500 ? "error" : "ok";
    await route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify(status === 200 ? { ok: true } : { ok: false, status: code }),
    });
  });
  await page.route("**/recaptcha/**", async (route) => {
    await route.fulfill({
      contentType: "application/javascript",
      body: "window.grecaptcha={ready(cb){cb()},execute:async()=>'token'};",
    });
  });

  async function send(name: string) {
    await page.goto("/contact");
    await page.locator("input[name='name']").fill(name);
    await page.locator("input[name='email']").fill("felipe@example.com");
    await page.locator("input[name='subject']").fill("Um assunto");
    await page.locator("textarea[name='message']").fill("Uma mensagem longa o bastante.");
    await page.getByRole("button", { name: "Enviar" }).click();
  }

  await send("Felipe Sales");
  await expect(page.getByText("Mensagem enviada.")).toBeVisible();
  await send("Negado");
  await expect(page.getByText("O envio não foi autorizado. Tente de novo.")).toBeVisible();
  await send("Lotado");
  await expect(page.getByText("Muitas tentativas. Tente mais tarde.")).toBeVisible();
  await send("Quebrou");
  await expect(page.getByText("Não foi possível enviar. Tente de novo.")).toBeVisible();
});

test("shows the content channels and one line per job", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
  const content = page.locator("#content");
  await expect(content.getByRole("link", { name: /^X/ })).toHaveAttribute(
    "href",
    "https://x.com/lfelipecsales",
  );
  await expect(content.getByRole("link", { name: /^YouTube/ })).toHaveCount(1);
  const icon = await content.locator(".channel-icon").first().boundingBox();
  expect(icon?.width).toBeLessThanOrEqual(56);
  await expect(
    page.getByText("Criei um app católico para as famílias viverem a fé no dia a dia."),
  ).toBeVisible();
});

test("follows the device theme, light by default", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(241, 244, 247)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(body).toHaveCSS("background-color", "rgb(15, 23, 34)");

  await page.getByRole("button", { name: /claro|light/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(body).toHaveCSS("background-color", "rgb(241, 244, 247)");
  await page.getByRole("button", { name: /escuro|dark/i }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
  await page.emulateMedia({ colorScheme: "light" });
  await expect(body).toHaveCSS("background-color", "rgb(241, 244, 247)");
});
