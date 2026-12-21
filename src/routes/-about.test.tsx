import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';

describe('about route', () => {
  it('renders the About page with author and course information', async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ['/about'] }),
    });

    await router.load();

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: 'About Us' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Developer' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'RS School React' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /github profile/i })).toHaveAttribute(
      'href',
      'https://github.com/gor-anastasii?tab=repositories',
    );

    expect(screen.getByRole('link', { name: /visit rs school/i })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
