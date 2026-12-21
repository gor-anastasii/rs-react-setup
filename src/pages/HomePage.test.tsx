import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import HomePage from './HomePage';

async function renderPage() {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HomePage,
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

  const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about',
    component: () => <div>About page</div>,
  });

  const routeTree = rootRoute.addChildren([homeRoute, charactersRoute, aboutRoute]);

  const router = createRouter({
    routeTree,
    history: createMemoryHistory({
      initialEntries: ['/'],
    }),
  });

  await router.load();

  return {
    ...render(<RouterProvider router={router} />),
    router,
  };
}

function getLinkUrl(name: RegExp) {
  const href = screen.getByRole('link', { name }).getAttribute('href');

  expect(href).not.toBeNull();

  return new URL(href!, 'http://localhost');
}

describe('HomePage rendering', () => {
  it('shows the hero section', async () => {
    await renderPage();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Explore the weirdest universe',
    );

    expect(screen.getByText('WELCOME TO THE MULTIVERSE')).toBeInTheDocument();
    expect(screen.getByText(/meet unforgettable characters/iu)).toBeInTheDocument();
  });

  it('shows the intro section', async () => {
    await renderPage();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'One universe. Endless possibilities.',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('YOUR NEXT ADVENTURE')).toBeInTheDocument();
    expect(screen.getByText(/browse the character catalog/iu)).toBeInTheDocument();
  });

  it.each([
    ['Unique characters', /meet aliens, scientists, heroes/iu],
    ['Find your favorite', /search the catalog/iu],
    ['Explore freely', /open character profiles/iu],
  ])('shows the "%s" feature card', async (title, description) => {
    await renderPage();

    const heading = screen.getByRole('heading', { level: 3, name: title });
    const card = heading.closest('article');

    expect(card).not.toBeNull();
    expect(within(card!).getByText(description)).toBeInTheDocument();
  });

  it('hides decorative art from assistive technologies', async () => {
    const { container } = await renderPage();

    expect(container.querySelector('.hero-art')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('HomePage navigation', () => {
  it('renders a link to the characters list with default query params', async () => {
    await renderPage();

    const url = getLinkUrl(/explore characters/iu);

    expect(url.pathname).toBe('/characters');
    expect(url.searchParams.get('page')).toBe('1');
    expect(url.searchParams.get('search')).toBe('');
  });

  it('renders a link to the about page', async () => {
    await renderPage();

    expect(getLinkUrl(/about project/iu).pathname).toBe('/about');
  });

  it('navigates to the characters list', async () => {
    const { router } = await renderPage();

    fireEvent.click(screen.getByRole('link', { name: /explore characters/iu }));

    await waitFor(() => {
      expect(screen.getByText('Characters list')).toBeInTheDocument();
    });

    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toMatchObject({ page: 1, search: '' });
  });

  it('navigates to the about page', async () => {
    const { router } = await renderPage();

    fireEvent.click(screen.getByRole('link', { name: /about project/iu }));

    await waitFor(() => {
      expect(screen.getByText('About page')).toBeInTheDocument();
    });

    expect(router.state.location.pathname).toBe('/about');
  });
});
