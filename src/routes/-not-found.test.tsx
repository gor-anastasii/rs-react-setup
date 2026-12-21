import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';

function createTestRouter(initialUrl: string) {
  return createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialUrl] }),
  });
}

describe('not found route', () => {
  it('renders 404 page for an unknown URL', async () => {
    const router = createTestRouter('/some-unknown-page');
    await router.load();

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: "This dimension doesn't exist.",
      }),
    ).toBeInTheDocument();
  });

  it("navigates to home when 'Return home' is clicked", async () => {
    const router = createTestRouter('/some-unknown-page');
    await router.load();

    render(<RouterProvider router={router} />);

    fireEvent.click(screen.getByRole('link', { name: /return home/iu }));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/');
    });

    expect(screen.queryByRole('heading', { name: '404' })).not.toBeInTheDocument();
  });
});
