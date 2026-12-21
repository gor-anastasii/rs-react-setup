import { test, expect } from './fixtures';
test('user can search characters by name', async ({ page }) => {
  await page.goto('/characters?page=2');

  const characterList = page.getByRole('region', { name: 'Character list' });
  const names = characterList.getByRole('heading', { level: 2 });

  await expect(names.first()).toBeVisible();

  await page.getByRole('searchbox', { name: 'Search characters' }).fill('rick');

  await expect(page).toHaveURL(
    (url) => url.searchParams.get('search') === 'rick' && url.searchParams.get('page') === '1',
  );
  await expect(names.first()).toContainText(/rick/i);
  await expect(names.filter({ hasNotText: /rick/i })).toHaveCount(0);
});
