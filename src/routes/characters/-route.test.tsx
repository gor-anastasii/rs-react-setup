import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from '@tanstack/react-router';
import { validateCharacterSearch } from './route';

describe('validateCharacterSearch', () => {
  it('parses a valid page and keeps the search string', () => {
    expect(validateCharacterSearch({ page: '2', search: 'rick' })).toEqual({
      page: 2,
      search: 'rick',
    });
  });

  it('treats page 0 as undefined (page must be positive)', () => {
    expect(validateCharacterSearch({ page: '0', search: 'morty' })).toEqual({
      page: undefined,
      search: 'morty',
    });
  });

  it('treats a negative page as undefined and a non-string search as empty', () => {
    expect(validateCharacterSearch({ page: '-1', search: 123 })).toEqual({
      page: undefined,
      search: '',
    });
  });

  it('treats a fractional page as undefined and an undefined search as empty', () => {
    expect(validateCharacterSearch({ page: '1.5', search: undefined })).toEqual({
      page: undefined,
      search: '',
    });
  });

  it('treats a missing page as undefined', () => {
    expect(validateCharacterSearch({ search: 'rick' })).toEqual({
      page: undefined,
      search: 'rick',
    });
  });
});

function createTestRouter(initialUrl: string) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const charactersRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/characters',
    validateSearch: validateCharacterSearch,
    beforeLoad: ({ search }) => {
      if (search.page === undefined) {
        throw redirect({
          search: {
            ...search,
            page: 1,
          },
          replace: true,
        });
      }
    },
    component: () => <div>Characters list</div>,
  });

  const routeTree = rootRoute.addChildren([charactersRoute]);

  return createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialUrl] }),
  });
}

describe('characters route redirects', () => {
  it('redirects /characters to /characters?page=1', async () => {
    const router = createTestRouter('/characters');
    await router.load();

    render(<RouterProvider router={router} />);

    await waitFor(() => {
      expect(router.state.location.search).toEqual({ page: 1, search: '' });
    });

    expect(router.state.location.pathname).toBe('/characters');
    expect(screen.getByText('Characters list')).toBeInTheDocument();
  });

  it('redirects /characters?search=rick to /characters?page=1&search=rick', async () => {
    const router = createTestRouter('/characters?search=rick');
    await router.load();

    render(<RouterProvider router={router} />);

    await waitFor(() => {
      expect(router.state.location.search).toEqual({
        page: 1,
        search: 'rick',
      });
    });

    expect(screen.getByText('Characters list')).toBeInTheDocument();
  });

  it('does not redirect /characters?page=2&search=rick', async () => {
    const router = createTestRouter('/characters?page=2&search=rick');
    await router.load();

    render(<RouterProvider router={router} />);

    expect(router.state.location.search).toEqual({
      page: 2,
      search: 'rick',
    });
    expect(screen.getByText('Characters list')).toBeInTheDocument();
  });
});
