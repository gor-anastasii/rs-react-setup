import { test, expect } from '@playwright/test';

test('user can open character details and return to the same list page', async ({ page }) => {
  await page.goto('/characters?page=2');

  const characterList = page.getByRole('region', { name: 'Character list' });
  const firstCard = characterList.getByRole('link').first();
  const details = page.getByRole('complementary', {
    name: 'Character details',
  });

  await expect(firstCard).toBeVisible();

  const href = await firstCard.getAttribute('href');
  if (!href) throw new Error('First character card has no href');

  const detailsPath = new URL(href, 'http://localhost').pathname;
  const characterId = detailsPath.split('/').pop();

  await firstCard.click();

  await expect(page).toHaveURL(
    (url) => url.pathname === detailsPath && url.searchParams.get('page') === '2',
  );
  await expect(details.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(details.getByText(`SUBJECT #${characterId}`, { exact: true })).toBeVisible();

  await details.getByRole('link', { name: /back to characters/i }).click();

  await expect(page).toHaveURL(
    (url) => url.pathname === '/characters' && url.searchParams.get('page') === '2',
  );
  await expect(details).toBeHidden();
  await expect(characterList).toBeVisible();
  await expect(firstCard).toHaveAttribute('href', href);
});
