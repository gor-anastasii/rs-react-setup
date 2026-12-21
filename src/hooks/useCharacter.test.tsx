import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Character } from '../api/characters';
import { useCharacter } from './useCharacter';

const API_URL = 'https://rickandmortyapi.com/api/character';

type MockResponse = {
  ok: boolean;
  status: number;
  json?: () => Promise<unknown>;
};

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.png',
};

const morty: Character = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/morty.png',
};

function okResponse(data: unknown): MockResponse {
  return { ok: true, status: 200, json: () => Promise.resolve(data) };
}

function stubFetchPending() {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise(() => {})),
  );
}

function stubFetchResolved(response: MockResponse) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useCharacter states', () => {
  it('starts in the loading state', () => {
    stubFetchPending();

    const { result } = renderHook(() => useCharacter(1));

    expect(result.current.loading).toBe(true);
    expect(result.current.character).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('returns the character after a successful load', async () => {
    stubFetchResolved(okResponse(rick));

    const { result } = renderHook(() => useCharacter(1));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.character).toEqual(rick);
    expect(result.current.error).toBeNull();
  });

  it("returns 'Character not found' on 404", async () => {
    stubFetchResolved({ ok: false, status: 404 });

    const { result } = renderHook(() => useCharacter(999));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Character not found');
    expect(result.current.character).toBeNull();
  });

  it('returns an error message when the API responds with 500', async () => {
    stubFetchResolved({ ok: false, status: 500 });

    const { result } = renderHook(() => useCharacter(1));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Failed to load character: 500');
    expect(result.current.character).toBeNull();
  });
});

describe('useCharacter params', () => {
  it('loads the new character and aborts the previous request', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(okResponse(rick))
      .mockResolvedValueOnce(okResponse(morty));
    vi.stubGlobal('fetch', fetchMock);

    const { result, rerender } = renderHook(({ id }) => useCharacter(id), {
      initialProps: { id: 1 },
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    expect(result.current.character).toEqual(rick);

    rerender({ id: 2 });

    expect(result.current.loading).toBe(true);
    expect(result.current.character).toBeNull();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    expect(result.current.character).toEqual(morty);

    const urls = fetchMock.mock.calls.map(([url]) => url);
    expect(urls).toEqual([`${API_URL}/1`, `${API_URL}/2`]);

    const [firstInit, secondInit] = fetchMock.mock.calls.map(
      ([, init]) => init as RequestInit | undefined,
    );
    expect(firstInit?.signal?.aborted).toBe(true);
    expect(secondInit?.signal?.aborted).toBe(false);
  });
});
