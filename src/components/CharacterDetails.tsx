import { Link } from '@tanstack/react-router';
import type { Character } from '../api/characters';

type CharacterDetailsProps = {
  character: Character;
  page: number;
  search: string;
};

function CharacterDetails({ character, page, search }: CharacterDetailsProps) {
  return (
    <article className="character-detail glass">
      <div className="detail-image-wrap">
        <img src={character.image} alt={character.name} />
        <span className={`status-badge status-${character.status.toLowerCase()}`}>
          <span className="status-dot" />
          {character.status}
        </span>
      </div>

      <div className="detail-content">
        <span className="eyebrow">SUBJECT #{character.id}</span>
        <h1>{character.name}</h1>
        <p className="detail-description">A unique inhabitant of the Rick and Morty multiverse.</p>

        <div className="detail-stats">
          <div className="detail-stat">
            <span>Status</span>
            <strong className={`status-text status-text-${character.status.toLowerCase()}`}>
              {character.status}
            </strong>
          </div>
          <div className="detail-stat">
            <span>Species</span>
            <strong>{character.species}</strong>
          </div>
          <div className="detail-stat">
            <span>Character ID</span>
            <strong>#{character.id}</strong>
          </div>
        </div>

        <Link
          to="/characters"
          search={{ page, search }}
          className="button button-primary detail-back-button"
        >
          Back to catalog <span>→</span>
        </Link>
      </div>
    </article>
  );
}

export default CharacterDetails;
