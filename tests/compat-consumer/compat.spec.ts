import { expect, test } from '@playwright/test';

test('release artifact runs in Angular 17.3', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.locator('ngxsmk-code-block code').nth(0)).toHaveText('Angular compatibility');
  await expect(page.locator('ngxsmk-code-block code').nth(1)).toHaveText('Streaming example');
  const chat = page.locator('ngxsmk-chat-layout');
  await expect(chat).toHaveCSS('--ngxsmk-chat-sidebar-width', '72px');
  await page.getByRole('button', { name: 'Toggle chat sidebar' }).click();
  await expect(chat).toHaveCSS('--ngxsmk-chat-sidebar-width', '320px');
  await page.getByRole('button', { name: 'Toggle chat sidebar' }).click();
  await expect(chat).toHaveCSS('--ngxsmk-chat-sidebar-width', '72px');
  await page.keyboard.press('Control+k');
  const commandSearch = page.getByLabel('Search commands');
  await commandSearch.fill('query');
  await expect(commandSearch).toHaveValue('query');
  await page.keyboard.press('Escape');
  await expect(commandSearch).toBeHidden();
  await page.keyboard.press('Control+k');
  await expect(commandSearch).toHaveValue('');
  await page.keyboard.press('Escape');
  await expect(commandSearch).toBeHidden();

  const group = page.locator('ngxsmk-input-group input');
  await expect(group).toBeVisible();
  await group.fill('Test value');
  await expect(group).toHaveValue('Test value');
  const name = page.locator('ngxsmk-form-field input');
  await name.fill('Ada');
  await page.getByRole('button', { name: 'Greet' }).click();
  await expect(page.getByRole('dialog')).toContainText('Ada');
  expect(errors).toEqual([]);
});
