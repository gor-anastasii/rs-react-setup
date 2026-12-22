import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import CharactersPage from './CharactersPage';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../api/characters';

vi.mock('../hooks/useCharacters');

const mockedUseCharacters = vi.mocked(useCharacters);

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
];

type HookResult = ReturnType<typeof useCharacters>;

function makeHookResult(overrides: Partial<HookResult> = {}): HookResult {
  return {
    characters: [],
    totalPages: 0,
    loading: false,
    error: null,
    ...overrides,
  };
}

type PageProps = {
  page?: number;
  search?: string;
  onPageChange?: (page: number) => void;
  onSearchChange?: (search: string) => void;
};

async function renderPage(props: PageProps = {}) {
  const defaultProps = {
    page: 1,
    search: '',
    onPageChange: vi.fn(),
    onSearchChange: vi.fn(),
    ...props,
  };

  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <CharactersPage {...defaultProps} />,
  });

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

  return {
    ...render(<RouterProvider router={router} />),
    props: defaultProps,
  };
}

describe('CharactersPage rendering states', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading indicator', async () => {
    mockedUseCharacters.mockReturnValue(makeHookResult({ loading: true }));

    await renderPage();

    expect(
      screen.getByRole('heading', {
        name: 'Travelling through dimensions...',
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText('No characters found')).not.toBeInTheDocument();
  });

  it('shows error message', async () => {
    mockedUseCharacters.mockReturnValue(makeHookResult({ error: 'Network error' }));

    await renderPage();

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');

    expect(screen.queryByText('Travelling through dimensions...')).not.toBeInTheDocument();
  });

  it('shows empty state when no characters and no error', async () => {
    mockedUseCharacters.mockReturnValue(
      makeHookResult({
        characters: [],
        totalPages: 1,
      }),
    );

    await renderPage();

    expect(
      screen.getByRole('heading', {
        name: 'No characters found',
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText('Travelling through dimensions...')).not.toBeInTheDocument();
  });

  it('renders character cards on success', async () => {
    mockedUseCharacters.mockReturnValue(
      makeHookResult({
        characters: mockCharacters,
        totalPages: 5,
      }),
    );

    await renderPage();

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    expect(screen.getByText('Morty Smith')).toBeInTheDocument();

    expect(screen.queryByText('No characters found')).not.toBeInTheDocument();

    expect(screen.queryByText('Travelling through dimensions...')).not.toBeInTheDocument();
  });
});

describe('CharactersPage interactions', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseCharacters.mockReturnValue(
      makeHookResult({
        characters: mockCharacters,
        totalPages: 5,
      }),
    );
  });

  it('passes page and search to useCharacters', async () => {
    await renderPage({
      page: 2,
      search: 'rick',
    });

    expect(mockedUseCharacters).toHaveBeenCalledWith(2, 'rick');
  });

  it('calls onPageChange when Next is clicked', async () => {
    const { props } = await renderPage({ page: 2 });

    const nextButton = screen.getByRole('button', {
      name: /next/iu,
    });

    fireEvent.click(nextButton);

    expect(props.onPageChange).toHaveBeenCalledTimes(1);
    expect(props.onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onSearchChange when search input changes', async () => {
    const { props } = await renderPage();

    fireEvent.change(
      screen.getByRole('searchbox', {
        name: 'Search characters',
      }),
      {
        target: { value: 'morty' },
      },
    );

    expect(props.onSearchChange).toHaveBeenCalledTimes(1);
    expect(props.onSearchChange).toHaveBeenCalledWith('morty');
  });
});
