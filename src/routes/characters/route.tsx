import { createFileRoute, Outlet } from '@tanstack/react-router';
import CharactersPage from '../../pages/CharactersPage';

export const Route = createFileRoute('/characters')({
  component: CharactersLayout,
});

function CharactersLayout() {
  return (
    <>
      <CharactersPage />
      <Outlet />
    </>
  );
}
