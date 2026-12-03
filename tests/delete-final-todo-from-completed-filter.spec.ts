import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Delete the final todo in the Completed filter', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const activeTask = page.getByRole('listitem').filter({ hasText: 'Active task' });
    const completedTask = page.getByRole('listitem').filter({ hasText: 'Completed task' });
    const allFilter = page.getByRole('link', { name: 'All' });
    const activeFilter = page.getByRole('link', { name: 'Active' });
    const completedFilter = page.getByRole('link', { name: 'Completed' });

    // 1. Create two todos and complete one of them.
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Active task');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Completed task');
    await newTodoInput.press('Enter');
    await completedTask.getByLabel('Toggle Todo').check();
    await expect(activeTask.getByLabel('Toggle Todo')).not.toBeChecked();
    await expect(completedTask.getByLabel('Toggle Todo')).toBeChecked();

    // 2. Open Completed and delete the only completed todo.
    await completedFilter.click();
    await expect(completedTask).toBeVisible();
    await completedTask.hover();
    await completedTask.getByRole('button', { name: 'Delete' }).click();
    await expect(completedTask).toBeHidden();
    await expect(allFilter).toBeVisible();
    await expect(activeFilter).toBeVisible();
    await expect(completedFilter).toBeVisible();

    await activeFilter.click();
    await expect(activeTask).toBeVisible();
    await expect(completedTask).toBeHidden();
  });
});
