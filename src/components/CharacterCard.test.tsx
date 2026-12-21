import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import CharacterCard from './CharacterCard';
import type { Character } from '../api/characters';

const mockCharacter: Character = {
  id: 42,
  name: 'Rick Sanchez',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  status: 'Alive',
  species: 'Human',
  // если тип Character требует остальные поля (origin, location, episode и т.п.),
  // допиши их здесь — TypeScript сам подскажет, каких не хватает.
};

async function renderCard() {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <CharacterCard character={mockCharacter} page={2} search="rick" />,
  });

  // Маршрут-заглушка, чтобы роутер мог разрезолвить `to="/characters/$characterId"`.
  const characterRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/characters/$characterId',
    component: () => <div>Character detail</div>,
  });

  const routeTree = rootRoute.addChildren([indexRoute, characterRoute]);

  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  await router.load();
  return render(<RouterProvider router={router} />);
}

describe('CharacterCard', () => {
  it('displays the character name', async () => {
    await renderCard();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('renders the image with the correct src and alt', async () => {
    await renderCard();
    const img = await screen.findByAltText('Rick Sanchez');
    expect(img).toHaveAttribute('src', mockCharacter.image);
    expect(img).toHaveAttribute('alt', 'Rick Sanchez');
  });

  it('links to /characters/42', async () => {
    await renderCard();
    const link = await screen.findByRole('link');
    const href = link.getAttribute('href');
    expect(href).not.toBeNull();
    const url = new URL(href!, 'http://localhost');
    expect(url.pathname).toBe('/characters/42');
  });

  it('preserves the page and search query parameters', async () => {
    await renderCard();
    const link = await screen.findByRole('link');
    const href = link.getAttribute('href');
    expect(href).not.toBeNull();
    const url = new URL(href!, 'http://localhost');

    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('search')).toBe('rick');
  });
});
