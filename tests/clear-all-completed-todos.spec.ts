import { test, expect } from '@playwright/test';

test.describe('Todo CRUD and filtering', () => {
  test('Clear all completed todos', async ({ page }) => {
    const newTodoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    const completedOne = page.getByRole('listitem').filter({ hasText: 'Completed one' });
    const completedTwo = page.getByRole('listitem').filter({ hasText: 'Completed two' });
    const stillActive = page.getByRole('listitem').filter({ hasText: 'Still active' });
    const clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });

    // 1. Create "Completed one", "Completed two", and "Still active".
    await page.goto('https://demo.playwright.dev/todomvc');
    await newTodoInput.fill('Completed one');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Completed two');
    await newTodoInput.press('Enter');
    await newTodoInput.fill('Still active');
    await newTodoInput.press('Enter');
    await expect(completedOne).toBeVisible();
    await expect(completedTwo).toBeVisible();
    await expect(stillActive).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('3 items left');

    // 2. Complete "Completed one" and "Completed two".
    await completedOne.getByLabel('Toggle Todo').check();
    await completedTwo.getByLabel('Toggle Todo').check();
    await expect(completedOne.getByLabel('Toggle Todo')).toBeChecked();
    await expect(completedTwo.getByLabel('Toggle Todo')).toBeChecked();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
    await expect(clearCompletedButton).toBeVisible();

    // 3. Click Clear completed.
    await clearCompletedButton.click();
    await expect(completedOne).toBeHidden();
    await expect(completedTwo).toBeHidden();
    await expect(stillActive).toBeVisible();
    await expect(page.locator('.todo-count')).toContainText('1 item left');
    await expect(clearCompletedButton).toBeHidden();
  });
});
