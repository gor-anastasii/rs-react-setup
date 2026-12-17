import { createFileRoute } from '@tanstack/react-router';
import CharacterPage from '../../pages/CharacterPage';

export const Route = createFileRoute('/characters/$characterId')({
  component: CharacterRoute,
});

function CharacterRoute() {
  const { characterId } = Route.useParams();

  return <CharacterPage characterId={Number(characterId)} />;
}
