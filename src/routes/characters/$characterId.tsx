import { createFileRoute } from '@tanstack/react-router';
import CharacterPage from '../../pages/CharacterPage';

export const Route = createFileRoute('/characters/$characterId')({
  component: CharacterRoute,
});

function CharacterRoute() {
  const { characterId } = Route.useParams();
  const { page, search } = Route.useSearch();

  return <CharacterPage characterId={Number(characterId)} page={page ?? 1} search={search} />;
}
