// Exemplo pronto: abre o site, adiciona uma tarefa e verifica.
import { test, expect } from "@playwright/test";

test("adiciona uma tarefa", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");

  const campo = page.getByPlaceholder("What needs to be done?");
  await campo.fill("Estudar testes");
  await campo.press("Enter");

  await expect(page.getByTestId("todo-item")).toHaveText(["Estudar testes"]);

  await page.screenshot({
  path: "evidencia.png"
});
});
