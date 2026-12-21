import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';

describe('about route', () => {
  it('renders the About page', async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ['/about'] }),
    });
    await router.load();

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });
});
