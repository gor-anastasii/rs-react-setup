import { test as base, expect } from '@playwright/test';
import type { Character, CharactersResponse } from '../src/api/characters';

const makeCharacter = (id: number): Character => ({
  id,
  name: id % 2 ? `Rick ${id}` : `Morty ${id}`,
  status: 'Alive',
  species: 'Human',
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
});

const characters = Array.from({ length: 40 }, (_, index) => makeCharacter(index + 1));
const PAGE_SIZE = 20;
const headers = { 'access-control-allow-origin': '*' };

export const test = base.extend<{ mockApi: void }>({
  mockApi: [
    async ({ page }, use) => {
      await page.route(
        (url) => url.hostname === 'rickandmortyapi.com',
        async (route) => {
          const url = new URL(route.request().url());

          if (url.pathname.includes('/avatar/')) {
            await route.fulfill({
              contentType: 'image/svg+xml',
              body: '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"/>',
            });
            return;
          }

          const id = url.pathname.match(/\/character\/(\d+)$/)?.[1];

          if (id) {
            await route.fulfill({ headers, json: makeCharacter(Number(id)) });
            return;
          }

          const pageNumber = Number(url.searchParams.get('page') ?? 1);
          const name = (url.searchParams.get('name') ?? '').toLowerCase();
          const found = characters.filter((item) => item.name.toLowerCase().includes(name));

          const response: CharactersResponse = {
            info: {
              count: found.length,
              pages: Math.ceil(found.length / PAGE_SIZE),
              next: null,
              prev: null,
            },
            results: found.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE),
          };

          await route.fulfill({ headers, json: response });
        },
      );

      await use();
    },
    { auto: true },
  ],
});

export { expect };
