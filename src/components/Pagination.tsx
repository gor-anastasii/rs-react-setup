type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages === 0) return null;

  return (
    <nav className="pagination" aria-label="Character pages">
      <button
        className="pagination-button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        ← Previous
      </button>

      <span className="pagination-info">
        <strong>{page}</strong>
        <span> / {totalPages}</span>
      </span>

      <button
        className="pagination-button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next →
      </button>
    </nav>
  );
}

export default Pagination;
