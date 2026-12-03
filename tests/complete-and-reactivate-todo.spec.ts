import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Complete and reactivate one todo', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const taskOne = page.getByRole('listitem').filter({ hasText: 'Task one' });
    const taskOneToggle = taskOne.getByLabel('Toggle Todo');
    const clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });

    // 1. Create "Task one" and "Task two".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Task one');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Task two');
    await newTodoInput.press('Enter');
    await expect(taskOneToggle).not.toBeChecked();
    await expect(page.getByRole('listitem').filter({ hasText: 'Task two' }).getByLabel('Toggle Todo')).not.toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('2 items left');

    // 2. Check the toggle checkbox for "Task one".
    await taskOneToggle.check();
    await expect(taskOneToggle).toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
    await expect(clearCompletedButton).toBeVisible();

    // 3. Uncheck the toggle checkbox for "Task one".
    await taskOneToggle.uncheck();
    await expect(taskOneToggle).not.toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('2 items left');
    await expect(clearCompletedButton).toBeHidden();
  });
});
