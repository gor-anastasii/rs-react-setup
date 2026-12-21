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
import NotFoundPage from './NotFoundPage';

async function renderPage() {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <div>Home page</div>,
  });

  const notFoundRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/missing',
    component: NotFoundPage,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute, notFoundRoute]),
    history: createMemoryHistory({
      initialEntries: ['/missing'],
    }),
  });

  await router.load();

  return {
    ...render(<RouterProvider router={router} />),
    router,
  };
}

describe('NotFoundPage rendering', () => {
  it('shows the 404 message', async () => {
    await renderPage();

    expect(screen.getByRole('heading', { level: 1, name: '404' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: "This dimension doesn't exist.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('LOST IN THE MULTIVERSE')).toBeInTheDocument();
    expect(
      screen.getByText('The page you are looking for may have moved or disappeared.'),
    ).toBeInTheDocument();
  });

  it('hides the illustration from assistive technologies', async () => {
    const { container } = await renderPage();

    expect(container.querySelector('.not-found-illustration')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});

describe('NotFoundPage navigation', () => {
  it('renders a link to the home page', async () => {
    await renderPage();

    expect(screen.getByRole('link', { name: /return home/iu })).toHaveAttribute('href', '/');
  });

  it('navigates to the home page', async () => {
    const { router } = await renderPage();

    fireEvent.click(screen.getByRole('link', { name: /return home/iu }));

    await waitFor(() => {
      expect(screen.getByText('Home page')).toBeInTheDocument();
    });

    expect(router.state.location.pathname).toBe('/');
  });
});
