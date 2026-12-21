import { useEffect, useState } from 'react';
import { getCharacters, type Character } from '../api/characters';

type Result =
  | {
      key: string;
      status: 'success';
      characters: Character[];
      totalPages: number;
    }
  | { key: string; status: 'error'; message: string };

export function useCharacters(page: number, search: string) {
  const [result, setResult] = useState<Result | null>(null);
  const key = `${page}:${search}`;

  useEffect(() => {
    const controller = new AbortController();

    getCharacters(page, search, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;

        setResult({
          key,
          status: 'success',
          characters: data.results,
          totalPages: data.info.pages,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setResult({
          key,
          status: 'error',
          message: err instanceof Error ? err.message : 'Unknown error',
        });
      });

    return () => controller.abort();
  }, [page, search, key]);

  const current = result?.key === key ? result : null;

  return {
    characters: current?.status === 'success' ? current.characters : [],
    totalPages: current?.status === 'success' ? current.totalPages : 0,
    loading: current === null,
    error: current?.status === 'error' ? current.message : null,
  };
}
