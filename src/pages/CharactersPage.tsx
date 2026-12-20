type CharactersPageProps = {
  page: number;
  search: string;
  onPageChange: (page: number) => void;
  onSearchChange: (search: string) => void;
};

function CharactersPage({ page, search, onPageChange, onSearchChange }: CharactersPageProps) {
  return (
    <div>
      <p>Current page: {page}</p>
      <p>Search: {search}</p>

      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search characters"
      />

      <button onClick={() => onPageChange(page + 1)}>Next page</button>
    </div>
  );
}

export default CharactersPage;
