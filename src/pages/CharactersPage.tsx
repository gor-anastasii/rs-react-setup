import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';

type CharactersPageProps = {
  page: number;
  search: string;
  onPageChange: (page: number) => void;
  onSearchChange: (search: string) => void;
};

function CharactersPage({ page, search, onPageChange, onSearchChange }: CharactersPageProps) {
  const { characters, totalPages, loading, error } = useCharacters(page, search);

  return (
    <div>
      <input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search characters"
      />

      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && characters.length === 0 && <p>Nothing found</p>}

      <section>
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} page={page} search={search} />
        ))}
      </section>
    </div>
  );
}

export default CharactersPage;
