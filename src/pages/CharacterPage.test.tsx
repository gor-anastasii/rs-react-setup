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

  // Целевой маршрут Close-ссылки. validateSearch нужен, чтобы Link
  // на /characters принимал search={{ page, search }} и клал их в URL.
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

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('shows error message', async () => {
    mockedUseCharacter.mockReturnValue(makeHookResult({ error: 'Not found' }));

    await renderPage();

    expect(screen.getByText(/Not found/u)).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('shows character name, image, status and species', async () => {
    mockedUseCharacter.mockReturnValue(makeHookResult({ character: mockCharacter }));

    await renderPage();

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    const img = screen.getByAltText('Rick Sanchez');
    expect(img).toHaveAttribute('src', mockCharacter.image);
    expect(screen.getByText(/Status: Alive/u)).toBeInTheDocument();
    expect(screen.getByText(/Species: Human/u)).toBeInTheDocument();
  });
});

describe('CharacterPage navigation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseCharacter.mockReturnValue(makeHookResult({ character: mockCharacter }));
  });

  it('close link points to /characters', async () => {
    await renderPage();

    const link = screen.getByRole('link', { name: /close/iu });
    const href = link.getAttribute('href');
    expect(href).not.toBeNull();

    const url = new URL(href!, 'http://localhost');
    expect(url.pathname).toBe('/characters');
  });

  it('preserves page and search query params in close link', async () => {
    await renderPage({ page: 3, search: 'rick' });

    const link = screen.getByRole('link', { name: /close/iu });
    const href = link.getAttribute('href');
    expect(href).not.toBeNull();

    const url = new URL(href!, 'http://localhost');
    expect(url.searchParams.get('page')).toBe('3');
    expect(url.searchParams.get('search')).toBe('rick');
  });

  it('navigates to /characters and preserves query params after Close click', async () => {
    const { router } = await renderPage({ page: 3, search: 'rick' });

    const link = screen.getByRole('link', { name: /close/iu });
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
