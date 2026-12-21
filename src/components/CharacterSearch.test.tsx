import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import CharacterSearch from './CharacterSearch';

function renderSearch(value = '') {
  const onChange = vi.fn();

  render(<CharacterSearch value={value} onChange={onChange} />);

  return {
    onChange,
    input: screen.getByRole('searchbox', { name: 'Search characters' }),
  };
}

describe('CharacterSearch rendering', () => {
  it('shows the heading, placeholder and hint', () => {
    const { input } = renderSearch();

    expect(screen.getByRole('heading', { name: 'Find your character' })).toBeInTheDocument();
    expect(input).toHaveAttribute('placeholder', 'Search by name...');
    expect(screen.getByText(/try searching for rick/iu)).toBeInTheDocument();
  });

  it('displays the passed value', () => {
    const { input } = renderSearch('Morty');

    expect(input).toHaveValue('Morty');
  });

  it('hides the clear button when the value is empty', () => {
    renderSearch();

    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
  });
});

describe('CharacterSearch interactions', () => {
  it('calls onChange with the typed value', () => {
    const { input, onChange } = renderSearch();

    fireEvent.change(input, { target: { value: 'Rick' } });

    expect(onChange).toHaveBeenCalledExactlyOnceWith('Rick');
  });

  it('calls onChange with an empty string when cleared', () => {
    const { onChange } = renderSearch('Rick');

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith('');
  });
});
