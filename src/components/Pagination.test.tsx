import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Pagination from './Pagination';

function renderPagination(page: number, totalPages: number) {
  const onPageChange = vi.fn();

  render(<Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />);

  return onPageChange;
}

const previous = () => screen.getByRole('button', { name: /previous/i });
const next = () => screen.getByRole('button', { name: /next/i });

afterEach(() => {
  cleanup();
});

describe('Pagination display and clicks', () => {
  it('shows the current page and total pages', () => {
    renderPagination(2, 5);
    const pagination = screen.getByRole('navigation', {
      name: 'Character pages',
    });

    expect(pagination.querySelector('.pagination-info')).toHaveTextContent('2 / 5');
  });

  it('calls onPageChange with page + 1 when Next is clicked', () => {
    const onPageChange = renderPagination(2, 5);

    fireEvent.click(next());

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange with page - 1 when Previous is clicked', () => {
    const onPageChange = renderPagination(2, 5);

    fireEvent.click(previous());

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});

describe('Pagination boundaries', () => {
  it('disables Previous on the first page', () => {
    const onPageChange = renderPagination(1, 5);

    expect(previous()).toBeDisabled();
    expect(next()).toBeEnabled();

    fireEvent.click(previous());

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('disables Next on the last page', () => {
    const onPageChange = renderPagination(5, 5);

    expect(next()).toBeDisabled();
    expect(previous()).toBeEnabled();

    fireEvent.click(next());

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('disables both buttons when there is only one page', () => {
    renderPagination(1, 1);

    expect(previous()).toBeDisabled();
    expect(next()).toBeDisabled();
  });

  it('renders nothing when there are no pages', () => {
    const { container } = render(<Pagination page={1} totalPages={0} onPageChange={vi.fn()} />);

    expect(container).toBeEmptyDOMElement();
  });
});
