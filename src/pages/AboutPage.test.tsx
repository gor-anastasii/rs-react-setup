import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from './AboutPage';

describe('AboutPage rendering', () => {
  it('shows the page heading and description', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('About Us');
    expect(screen.getByText('ABOUT THE PROJECT')).toBeInTheDocument();
    expect(screen.getByText(/a project created as part of/iu)).toBeInTheDocument();
  });

  it('shows the author card', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { level: 2, name: 'Developer' })).toBeInTheDocument();
    expect(screen.getByText('THE AUTHOR')).toBeInTheDocument();
    expect(screen.getByText(/i'm the author of this project/iu)).toBeInTheDocument();
  });

  it('shows the course card', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { level: 2, name: 'RS School React' })).toBeInTheDocument();
    expect(screen.getByText('EDUCATION')).toBeInTheDocument();
    expect(screen.getByText(/this application was developed/iu)).toBeInTheDocument();
  });
});

describe('AboutPage external links', () => {
  it.each([
    [/github profile/iu, 'https://github.com/gor-anastasii?tab=repositories'],
    [/visit rs school/iu, 'https://rs.school/courses/reactjs'],
  ])('renders a safe external link %s', (name, href) => {
    render(<AboutPage />);

    const link = screen.getByRole('link', { name });

    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
