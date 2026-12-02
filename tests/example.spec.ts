import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/React • TodoMVC/);
});

test('put todos on fields', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  await page.getByRole("textbox", {name: "What needs to be done?"}).click();
  await page.getByRole("textbox", {name: "What needs to be done?"}).fill("study postgres");
  await page.getByRole("textbox", {name: "What needs to be done?"}).press("Enter");
  await page.getByRole("textbox", {name: "What needs to be done?"}).fill("study for cnh");
  await page.getByRole("textbox", {name: "What needs to be done?"}).press("Enter");
  await page.getByRole("listitem").filter({hasText: "study postgres"}).getByLabel("Toggle Todo").check();
  await expect(page.getByText("study postgres")).toBeVisible();
  await page.getByRole("link", {name: "Active"}).click();
  await expect(page.getByText("study for cnh")).toBeVisible();
  await page.getByRole("link", {name: "Completed"}).click();
  await expect(page.getByTestId("todo-title")).toBeVisible();
});
