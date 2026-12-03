import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Mark all todos complete and active', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const markAllToggle = page.getByRole('checkbox', { name: '❯Mark all as complete' });
    const todoToggles = page.getByLabel('Toggle Todo');
    const clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });

    // 1. Create "Task one" and "Task two".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Task one');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task two');
    await newTodoInput.press('Enter');
    await expect(todoToggles).toHaveCount(2);
    await expect(todoToggles.nth(0)).not.toBeChecked();
    await expect(todoToggles.nth(1)).not.toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('2 items left');

    // 2. Click Mark all as complete.
    await markAllToggle.check();
    await expect(todoToggles).toHaveCount(2);
    await expect(todoToggles.nth(0)).toBeChecked();
    await expect(todoToggles.nth(1)).toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('0 items left');
    await expect(clearCompletedButton).toBeVisible();

    // 3. Click Mark all as complete again.
    await markAllToggle.uncheck();
    await expect(todoToggles.nth(0)).not.toBeChecked();
    await expect(todoToggles.nth(1)).not.toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('2 items left');
    await expect(clearCompletedButton).toBeHidden();
  });
});
