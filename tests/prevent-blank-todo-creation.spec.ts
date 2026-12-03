import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Prevent blank todo creation', async ({ page }) => {
    // 1. Start from a fresh TodoMVC page.
    await page.goto('https://demo.playwright.dev/todomvc');
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    await expect(newTodoInput).toBeVisible();
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();

    // 2. Enter only spaces and press Enter.
    await newTodoInput.fill('   ');
    await newTodoInput.press('Enter');
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();

    // 3. Submit an empty input by pressing Enter.
    await newTodoInput.press('Enter');
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();
    await expect(newTodoInput).toBeVisible();
  });
});
