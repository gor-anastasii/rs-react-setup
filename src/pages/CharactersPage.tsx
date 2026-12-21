import CharacterCard from '../components/CharacterCard';
import CharacterSearch from '../components/CharacterSearch';
import Pagination from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';

type CharactersPageProps = {
  page: number;
  search: string;
  onPageChange: (page: number) => void;
  onSearchChange: (search: string) => void;
};

function CatalogHeading() {
  return (
    <section className="page-heading catalog-heading">
      <span className="eyebrow">THE MULTIVERSE DATABASE</span>
      <h1>
        Explore the <span className="gradient-text">multiverse</span>
      </h1>
      <p>Meet the strange and wonderful inhabitants of the Rick and Morty universe.</p>
    </section>
  );
}

function CatalogLoading() {
  return (
    <output className="state-card glass">
      <span className="state-emoji">🌀</span>
      <h2>Travelling through dimensions...</h2>
      <p>Loading characters. Please wait.</p>
    </output>
  );
}

function CatalogError({ message }: { message: string }) {
  return (
    <div className="state-card glass" role="alert">
      <span className="state-emoji">😵</span>
      <h2>Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}

function EmptyCatalog() {
  return (
    <div className="state-card glass">
      <span className="state-emoji">👀</span>
      <h2>No characters found</h2>
      <p>Try another name. Maybe they are hiding in another dimension.</p>
    </div>
  );
}

type CharacterGridProps = {
  characters: ReturnType<typeof useCharacters>['characters'];
  page: number;
  search: string;
};

function CharacterGrid({ characters, page, search }: CharacterGridProps) {
  return (
    <section className="character-grid" aria-label="Character list">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} page={page} search={search} />
      ))}
    </section>
  );
}

function CharactersPage({ page, search, onPageChange, onSearchChange }: CharactersPageProps) {
  const { characters, totalPages, loading, error } = useCharacters(page, search);

  return (
    <section className="catalog-main">
      <CatalogHeading />
      <CharacterSearch value={search} onChange={onSearchChange} />

      {loading && <CatalogLoading />}
      {error && <CatalogError message={error} />}
      {!loading && !error && characters.length === 0 && <EmptyCatalog />}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterGrid characters={characters} page={page} search={search} />
          <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
        </>
      )}
    </section>
  );
}

export default CharactersPage;
