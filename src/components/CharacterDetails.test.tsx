import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import CharacterDetails from './CharacterDetails';
import type { Character } from '../api/characters';

const mockCharacter: Character = {
  id: 42,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
};

async function renderDetails(character: Character = mockCharacter) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const charactersRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/characters',
    validateSearch: (raw: Record<string, unknown>) => ({
      page: Number(raw.page) || 1,
      search: typeof raw.search === 'string' ? raw.search : '',
    }),
    component: () => <div>Characters list</div>,
  });

  const detailsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/details',
    component: () => <CharacterDetails character={character} page={3} search="rick" />,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([charactersRoute, detailsRoute]),
    history: createMemoryHistory({
      initialEntries: ['/details'],
    }),
  });

  await router.load();

  return {
    ...render(<RouterProvider router={router} />),
    router,
  };
}

describe('CharacterDetails rendering', () => {
  it('shows character information', async () => {
    await renderDetails();

    expect(screen.getByRole('heading', { level: 1, name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      mockCharacter.image,
    );
    expect(screen.getByText('SUBJECT #42')).toBeInTheDocument();
    expect(screen.getByText('#42', { selector: 'strong' })).toBeInTheDocument();
    expect(screen.getByText('Human', { selector: 'strong' })).toBeInTheDocument();
  });

  it.each(['Alive', 'Dead', 'unknown'] as const)('shows the "%s" status', async (status) => {
    const { container } = await renderDetails({ ...mockCharacter, status });
    const modifier = status.toLowerCase();

    expect(container.querySelector('.status-badge')).toHaveClass(`status-${modifier}`);
    expect(container.querySelector('.status-badge')).toHaveTextContent(status);
    expect(screen.getByText(status, { selector: 'strong' })).toHaveClass(`status-text-${modifier}`);
  });
});

describe('CharacterDetails navigation', () => {
  it('navigates to the catalog and preserves query params', async () => {
    const { router } = await renderDetails();

    fireEvent.click(screen.getByRole('link', { name: /back to catalog/iu }));

    await waitFor(() => {
      expect(screen.getByText('Characters list')).toBeInTheDocument();
    });

    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toMatchObject({
      page: 3,
      search: 'rick',
    });
  });
});
