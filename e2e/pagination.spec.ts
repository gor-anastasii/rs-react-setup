import { test, expect } from '@playwright/test';

test('user can navigate between character pages', async ({ page }) => {
  await page.goto('/characters?page=1');

  const characterList = page.getByRole('region', { name: 'Character list' });
  const cards = characterList.getByRole('link');

  await expect(page.getByRole('heading', { name: /explore the multiverse/i })).toBeVisible();
  await expect(characterList).toBeVisible();
  await expect(cards).not.toHaveCount(0);

  const firstPageHref = await cards.first().getAttribute('href');
  if (!firstPageHref) throw new Error('First character card has no href');

  await page.getByRole('button', { name: /next/i }).click();

  await expect(page).toHaveURL(/[?&]page=2(&|$)/);
  await expect(characterList).toBeVisible();
  await expect(cards).not.toHaveCount(0);
  await expect(cards.first()).not.toHaveAttribute('href', firstPageHref);

  await page.getByRole('button', { name: /previous/i }).click();

  await expect(page).toHaveURL(/[?&]page=1(&|$)/);
  await expect(characterList).toBeVisible();
  await expect(cards).not.toHaveCount(0);
  await expect(cards.first()).toHaveAttribute('href', firstPageHref);
});
