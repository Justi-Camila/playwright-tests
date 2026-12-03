import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Create one or more todos', async ({ page }) => {
    // 1. Start from a fresh TodoMVC page with no existing todos.
    await page.goto('https://demo.playwright.dev/todomvc');
    await expect(page.getByRole('heading', { name: 'todos' })).toBeVisible();
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    await expect(newTodoInput).toBeVisible();
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();

    // 2. Enter "Buy groceries" and press Enter.
    await newTodoInput.fill('Buy groceries');
    await newTodoInput.press('Enter');
    await expect(page.getByText('Buy groceries', { exact: true })).toBeVisible();
    await expect(newTodoInput).toHaveValue('');
    await expect(page.locator('.todo-count')).toContainText('1 item left');

    // 3. Enter "Call the dentist" and press Enter.
    await newTodoInput.fill('Call the dentist');
    await newTodoInput.press('Enter');
    await expect(page.locator('.todo-list')).toMatchAriaSnapshot(`
      - list:
        - listitem: "Buy groceries"
        - listitem: "Call the dentist"
    `);
    await expect(page.locator('.todo-count')).toContainText('2 items left');
  });
});
