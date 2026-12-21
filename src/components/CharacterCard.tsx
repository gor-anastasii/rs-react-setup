import { Link } from '@tanstack/react-router';
import type { Character } from '../api/characters';

type CharacterCardProps = {
  character: Character;
  page: number;
  search: string;
};

function CharacterCard({ character, page, search }: CharacterCardProps) {
  const statusClass = character.status.toLowerCase();

  return (
    <Link
      to="/characters/$characterId"
      params={{ characterId: String(character.id) }}
      search={{ page, search }}
      className="character-card glass"
    >
      <div className="character-image-wrap">
        <img src={character.image} alt={character.name} loading="lazy" />
        <span className={`status-badge status-${statusClass}`}>
          <span className="status-dot" />
          {character.status}
        </span>
      </div>

      <div className="character-info">
        <span className="character-id">SUBJECT #{character.id}</span>
        <h2>{character.name}</h2>
        <p>{character.species}</p>
        <span className="card-link">
          View profile <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}

export default CharacterCard;
