import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Delete an individual todo', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const keepTask = page.getByRole('listitem').filter({ hasText: 'Keep task' });
    const deleteTask = page.getByRole('listitem').filter({ hasText: 'Delete task' });

    // 1. Create "Keep task" and "Delete task".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Keep task');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Delete task');
    await newTodoInput.press('Enter');
    await expect(keepTask).toBeVisible();
    await expect(deleteTask).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('2 items left');

    // 2. Hover over "Delete task" and click its delete control.
    await deleteTask.hover();
    await deleteTask.getByRole('button', { name: 'Delete' }).click();
    await expect(deleteTask).toBeHidden();
    await expect(keepTask).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
  });
});
