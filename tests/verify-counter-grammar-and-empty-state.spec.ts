import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Verify counter grammar and empty state', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const counter = page.locator('.todo-count');
    const firstTask = page.getByRole('listitem').filter({ hasText: 'First task' });
    const secondTask = page.getByRole('listitem').filter({ hasText: 'Second task' });

    // 1. Start with no todos.
    await page.goto('https://demo.playwright.dev/todomvc');
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();

    // 2. Create one todo, then create a second todo.
    await newTodoInput.fill('First task');
    await newTodoInput.press('Enter');
    await expect(counter).toContainText('1 item left');
    await newTodoInput.fill('Second task');
    await newTodoInput.press('Enter');
    await expect(counter).toContainText('2 items left');

    // 3. Delete both todos.
    await firstTask.hover();
    await firstTask.getByRole('button', { name: 'Delete' }).click();
    await secondTask.hover();
    await secondTask.getByRole('button', { name: 'Delete' }).click();
    await expect(page.locator('.todo-list')).toBeHidden();
    await expect(page.locator('.footer')).toBeHidden();
    await expect(counter).toBeHidden();
    await expect(page.getByRole('link', { name: 'All' })).toBeHidden();
  });
});
