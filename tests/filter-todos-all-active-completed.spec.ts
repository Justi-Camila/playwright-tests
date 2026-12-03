import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Filter todos by All, Active, and Completed', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const activeTask = page.getByRole('listitem').filter({ hasText: 'Active task' });
    const completedTask = page.getByRole('listitem').filter({ hasText: 'Completed task' });
    const activeFilter = page.getByRole('link', { name: 'Active' });
    const completedFilter = page.getByRole('link', { name: 'Completed' });
    const allFilter = page.getByRole('link', { name: 'All' });

    // 1. Create "Active task" and "Completed task", then complete "Completed task".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Active task');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Completed task');
    await newTodoInput.press('Enter');
    await completedTask.getByLabel('Toggle Todo').check();
    await expect(activeTask.getByLabel('Toggle Todo')).not.toBeChecked();
    await expect(completedTask.getByLabel('Toggle Todo')).toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('1 item left');

    // 2. Click Active.
    await activeFilter.click();
    await expect(activeTask).toBeVisible();
    await expect(completedTask).toBeHidden();
    await expect(activeFilter).toHaveClass(/selected/);

    // 3. Click Completed.
    await completedFilter.click();
    await expect(completedTask).toBeVisible();
    await expect(activeTask).toBeHidden();
    await expect(completedFilter).toHaveClass(/selected/);

    // 4. Click All.
    await allFilter.click();
    await expect(activeTask).toBeVisible();
    await expect(completedTask).toBeVisible();
    await expect(allFilter).toHaveClass(/selected/);
  });
});
