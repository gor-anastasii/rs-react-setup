import { useEffect, useState } from 'react';
import { getCharacter, type Character } from '../api/characters';

type Result =
  | { id: number; status: 'success'; character: Character }
  | { id: number; status: 'error'; message: string };

export function useCharacter(characterId: number) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getCharacter(characterId, controller.signal)
      .then((character) => {
        setResult({ id: characterId, status: 'success', character });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setResult({
          id: characterId,
          status: 'error',
          message: err instanceof Error ? err.message : 'Unknown error',
        });
      });

    return () => controller.abort();
  }, [characterId]);

  const current = result?.id === characterId ? result : null;

  return {
    character: current?.status === 'success' ? current.character : null,
    loading: current === null,
    error: current?.status === 'error' ? current.message : null,
  };
}
