import { test, expect } from "@playwright/test";
import { metodoLessons, metodoQuestions, metodoRecipes, metodoUnits } from "../content/metodo";
import { buildSession, selectQuestions, storageKey } from "../lib/study";

test("Método covers every source block and separates exercises from source concepts", () => {
  expect(metodoUnits).toHaveLength(11);
  expect(selectQuestions("metodologia")).toHaveLength(metodoQuestions.length);
  for (const unit of metodoUnits) {
    expect(metodoLessons.some((lesson) => lesson.unit === unit.id)).toBe(true);
    const bank = selectQuestions("metodologia", "flashcard", "all", { unitIds: [unit.id] });
    expect(bank.length).toBeGreaterThanOrEqual(3);
    for (const question of bank) {
      expect(question.sourcePages![0]).toBeGreaterThanOrEqual(unit.pages[0]);
      expect(question.sourcePages![1]).toBeLessThanOrEqual(unit.pages[1]);
    }
  }
  expect(new Set(buildSession(metodoQuestions, 11, false).map((q) => q.unit)).size).toBe(11);
  for (const recipe of metodoRecipes) {
    const question = metodoQuestions.find((q) => q.id === `metodo-calculo-${recipe.id}`)!;
    expect(question.calculation?.steps.length).toBeGreaterThan(1);
    expect(question.source).toContain("añadidos para practicar");
  }
});

test("Método guides recognition, calculations, feedback and pending review", async ({ page }) => {
  await page.goto("/#subject/metodologia");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Metodología de la Investigación");
  await page.getByLabel("¿Qué busca la consigna?").selectOption("comparar");
  await page.getByLabel("¿Se repiten o emparejan las personas?").selectOption("si");
  await expect(page.getByRole("status").filter({ hasText: "t de Student" })).toContainText("relacionadas");
  await page.getByLabel("Condiciones y factores").selectOption("tres");
  await expect(page.getByRole("status").filter({ hasText: "Tres o más" })).toContainText("medidas repetidas");
  await page.getByRole("button", { name: "Practicar cálculos", exact: false }).click();
  await expect(page.getByRole("heading", { name: "Resolución paso a paso" })).toHaveCount(0);
  await page.getByText("Necesito una pista:").click();
  await expect(page.getByText("¿Qué proporción del total? ¿Qué porcentaje?", { exact: true })).toBeVisible();
  await page.getByRole("radio").nth(0).check();
  await page.getByRole("button", { name: "Comprobar respuesta" }).click();
  await expect(page.getByRole("heading", { name: "Resolución paso a paso" })).toBeVisible();
  await expect(page.getByText("0,25 × 100 = 25 %.", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Volver a la materia" }).click();
  await page.reload();
  const progress = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storageKey);
  expect(progress["metodo-calculo-frecuencia"].mastered).toBe(false);
  await page.getByLabel("Solo pendientes de repaso").check();
  await page.getByRole("button", { name: "Empezar sesión" }).click();
  await expect(page.getByText("Pregunta 1 de 1", { exact: true })).toBeVisible();
});

test("Método block notes, oral review and narrow layout", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/#subject/metodologia");
  await page.locator("summary").filter({ hasText: "4 · Observación sistemática" }).click();
  await expect(page.getByRole("heading", { name: "Medidas de conducta", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Repasar este bloque sin mirar" }).click();
  await page.getByRole("button", { name: "Ver guía de respuesta" }).click();
  await page.getByRole("button", { name: "Lo pude explicar", exact: true }).click();
  await expect(page.getByRole("button", { name: "Siguiente pregunta" })).toBeEnabled();
});
