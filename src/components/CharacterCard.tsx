import { Link } from '@tanstack/react-router';
import type { Character } from '../api/characters';

type CharacterCardProps = {
  character: Character;
  page: number;
  search: string;
};

function CharacterCard({ character, page, search }: CharacterCardProps) {
  return (
    <Link
      to="/characters/$characterId"
      params={{ characterId: String(character.id) }}
      search={{ page, search }}
    >
      <article>
        <img src={character.image} alt={character.name} width={150} height={150} />
        <h2>{character.name}</h2>
        <p>
          {character.status} — {character.species}
        </p>
      </article>
    </Link>
  );
}

export default CharacterCard;
