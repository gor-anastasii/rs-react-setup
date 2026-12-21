type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages === 0) return null;

  return (
    <div>
      <button onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
        Previous page
      </button>
      <span>
        {' '}
        Page {page} of {totalPages}{' '}
      </span>
      <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
        Next page
      </button>
    </div>
  );
}

export default Pagination;
