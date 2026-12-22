import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import CharactersPage from '../../pages/CharactersPage';

type CharacterSearch = {
  page?: number;
  search: string;
};

export function validateCharacterSearch(search: Record<string, unknown>): CharacterSearch {
  const pageNumber = Number(search.page);

  return {
    page: Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : undefined,
    search: typeof search.search === 'string' ? search.search : '',
  };
}

export const Route = createFileRoute('/characters')({
  validateSearch: validateCharacterSearch,
  beforeLoad: ({ search }) => {
    if (search.page === undefined) {
      throw redirect({
        search: {
          ...search,
          page: 1,
        },
        replace: true,
      });
    }
  },
  component: CharactersLayout,
});

function CharactersLayout() {
  const { page, search } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <main className="page-container catalog-page">
      <div className="catalog-layout">
        <CharactersPage
          page={page ?? 1}
          search={search}
          onPageChange={(nextPage) =>
            navigate({
              search: (prev) => ({ ...prev, page: nextPage }),
            })
          }
          onSearchChange={(nextSearch) =>
            navigate({
              search: (prev) => ({ ...prev, search: nextSearch, page: 1 }),
            })
          }
        />

        <aside className="character-detail-slot" aria-label="Character details">
          <Outlet />
        </aside>
      </div>
    </main>
  );
}
