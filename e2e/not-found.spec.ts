import { test, expect } from './fixtures';

test('user can return home from the 404 page', async ({ page }) => {
  await page.goto('/this-route-does-not-exist');

  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();

  await page.getByRole('link', { name: /return home/i }).click();

  await expect(page).toHaveURL('/');
  await expect(
    page.getByRole('heading', { name: /explore the\s*weirdest universe/i }),
  ).toBeVisible();
});
