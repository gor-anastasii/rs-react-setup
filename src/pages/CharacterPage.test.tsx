import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import CharacterPage from './CharacterPage';
import { useCharacter } from '../hooks/useCharacter';
import type { Character } from '../api/characters';

vi.mock('../hooks/useCharacter');

const mockedUseCharacter = vi.mocked(useCharacter);

const mockCharacter: Character = {
  id: 42,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
};

type HookResult = ReturnType<typeof useCharacter>;

function makeHookResult(overrides: Partial<HookResult> = {}): HookResult {
  return {
    character: null,
    loading: false,
    error: null,
    ...overrides,
  };
}

type PageProps = {
  page?: number;
  search?: string;
};

async function renderPage(props: PageProps = {}) {
  const { page = 1, search = '' } = props;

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

  const characterRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/characters/$characterId',
    component: () => <CharacterPage characterId={mockCharacter.id} page={page} search={search} />,
  });

  const routeTree = rootRoute.addChildren([charactersRoute, characterRoute]);

  const router = createRouter({
    routeTree,
    history: createMemoryHistory({
      initialEntries: [`/characters/${mockCharacter.id}`],
    }),
  });

  await router.load();

  return {
    ...render(<RouterProvider router={router} />),
    router,
    props: { page, search },
  };
}

describe('CharacterPage rendering states', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading indicator', async () => {
    mockedUseCharacter.mockReturnValue(makeHookResult({ loading: true }));

    await renderPage();

    expect(
      screen.getByRole('heading', {
        name: 'Finding this character...',
      }),
    ).toBeInTheDocument();
  });

  it('shows error message', async () => {
    mockedUseCharacter.mockReturnValue(makeHookResult({ error: 'Not found' }));

    await renderPage();

    expect(screen.getByRole('alert')).toHaveTextContent('Not found');

    expect(
      screen.getByRole('heading', {
        name: 'Character not found',
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText('Finding this character...')).not.toBeInTheDocument();
  });

  it('shows character details on success', async () => {
    mockedUseCharacter.mockReturnValue(makeHookResult({ character: mockCharacter }));

    await renderPage();

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();

    const img = screen.getByAltText('Rick Sanchez');

    expect(img).toHaveAttribute('src', mockCharacter.image);
    expect(screen.getByText('Alive', { selector: 'strong' })).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();

    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Species')).toBeInTheDocument();
  });
});

describe('CharacterPage navigation', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseCharacter.mockReturnValue(makeHookResult({ character: mockCharacter }));
  });

  it('renders a link to the characters list', async () => {
    await renderPage();

    const link = screen.getByRole('link', {
      name: /back to characters/iu,
    });

    const href = link.getAttribute('href');

    expect(href).not.toBeNull();

    const url = new URL(href!, 'http://localhost');

    expect(url.pathname).toBe('/characters');
  });

  it('preserves page and search query params in the back link', async () => {
    await renderPage({ page: 3, search: 'rick' });

    const link = screen.getByRole('link', {
      name: /back to characters/iu,
    });

    const href = link.getAttribute('href');

    expect(href).not.toBeNull();

    const url = new URL(href!, 'http://localhost');

    expect(url.searchParams.get('page')).toBe('3');
    expect(url.searchParams.get('search')).toBe('rick');
  });

  it('navigates to characters list and preserves query params', async () => {
    const { router } = await renderPage({
      page: 3,
      search: 'rick',
    });

    const link = screen.getByRole('link', {
      name: /back to characters/iu,
    });

    fireEvent.click(link);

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
