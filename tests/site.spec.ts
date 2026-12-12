import { test, expect } from "@playwright/test";

test("localized links, preferences and all topic groups", async ({ page }) => {
  await page.goto("/");
  for (const [lang, label, prefix] of [
    ["zh-CN", "简体中文", "/zh-CN"],
    ["en", "English", "/en"],
    ["zh-TW", "繁體中文", ""],
  ] as const) {
    await page.getByRole("button", { name: /Language|语言|語言/ }).click();
    await page.getByRole("menuitemradio", { name: label }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(
      page.locator(`a[href="https://docs.teyru.dev${prefix}/docs"]`),
    ).toHaveCount(3);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.getByRole("button", { name: /主題/ }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-TW");
  await expect(page).toHaveTitle("Teyru — Java 語法，原生執行檔。");
  let count = 0;
  for (const group of await page.locator("[aria-pressed]").all()) {
    await group.click();
    for (const button of await page.locator("h3 button").all()) {
      await button.click();
      await expect(button).toHaveAttribute("aria-expanded", "true");
      count++;
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
  expect(count).toBe(22);
});

test("copy buttons place runnable commands and unnumbered source on the clipboard", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Get started" }).click();
  const buttons = page.getByRole("button", { name: "Copy", exact: true });
  const expected = [
    "go install github.com/teyru-lang/Teyru/cmd/teyru@latest",
    "teyru run hello.teyru",
    'class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello, Teyru!")\n  }\n}',
  ];
  for (const [i, value] of expected.entries()) {
    await buttons.nth(i).click();
    await expect(buttons.nth(i)).toContainText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      value,
    );
  }
});
