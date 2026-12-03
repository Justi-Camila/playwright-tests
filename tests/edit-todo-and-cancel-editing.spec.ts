import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Edit a todo and cancel editing', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const editInput = page.getByRole('textbox', { name: 'Edit' });

    // 1. Create "Original task".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Original task');
    await newTodoInput.press('Enter');
    await expect(page.getByText('Original task', { exact: true })).toBeVisible();

    // 2. Double-click the todo label.
    await page.getByTestId('todo-title').dblclick();
    await expect(editInput).toBeFocused();
    await expect(editInput).toHaveValue('Original task');

    // 3. Replace the text with "Updated task" and press Enter.
    await editInput.fill('Updated task');
    await editInput.press('Enter');
    await expect(editInput).toBeHidden();
    await expect(page.getByText('Updated task', { exact: true })).toBeVisible();

    // 4. Enter edit mode, change the text to "Temporary edit", and press Escape.
    await page.getByTestId('todo-title').dblclick();
    await editInput.fill('Temporary edit');
    await editInput.press('Escape');
    await expect(editInput).toBeHidden();
    await expect(page.getByText('Updated task', { exact: true })).toBeVisible();
    await expect(page.getByText('Temporary edit', { exact: true })).toBeHidden();

    // 5. Double-click the todo, clear all text, and press Enter.
    await page.getByTestId('todo-title').dblclick();
    await editInput.fill('');
    await editInput.press('Enter');
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();
  });
});
