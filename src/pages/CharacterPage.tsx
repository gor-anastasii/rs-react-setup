import { Link } from '@tanstack/react-router';
import CharacterDetails from '../components/CharacterDetails';
import { useCharacter } from '../hooks/useCharacter';

type CharacterPageProps = {
  characterId: number;
  page: number;
  search: string;
};

function CharacterLoading() {
  return (
    <output className="state-card glass detail-state">
      <span className="state-emoji">🌀</span>
      <h2>Finding this character...</h2>
    </output>
  );
}

function CharacterError({ message }: { message: string }) {
  return (
    <div className="state-card glass detail-state" role="alert">
      <span className="state-emoji">😵</span>
      <h2>Character not found</h2>
      <p>{message}</p>
    </div>
  );
}

function CharacterPage({ characterId, page, search }: CharacterPageProps) {
  const { character, loading, error } = useCharacter(characterId);

  return (
    <section className="character-detail-page">
      <Link to="/characters" search={{ page, search }} className="back-link">
        ← Back to characters
      </Link>

      {loading && <CharacterLoading />}
      {error && <CharacterError message={error} />}
      {character && <CharacterDetails character={character} page={page} search={search} />}
    </section>
  );
}

export default CharacterPage;
