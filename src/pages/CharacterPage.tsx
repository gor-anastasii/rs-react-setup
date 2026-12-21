import { Link } from '@tanstack/react-router';
import { useCharacter } from '../hooks/useCharacter';

type CharacterPageProps = {
  characterId: number;
  page: number;
  search: string;
};

const CharacterPage = ({ characterId, page, search }: CharacterPageProps) => {
  const { character, loading, error } = useCharacter(characterId);

  return (
    <main>
      <h1>Character</h1>

      <Link to="/characters" search={{ page, search }}>
        Close
      </Link>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {character && (
        <article>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
        </article>
      )}
    </main>
  );
};

export default CharacterPage;
