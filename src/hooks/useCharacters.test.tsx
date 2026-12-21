import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Character } from '../api/characters';
import { useCharacters } from './useCharacters';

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

const mockResponse = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [rick],
};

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

describe('useCharacters states', () => {
  it('starts in the loading state', () => {
    stubFetchPending();

    const { result } = renderHook(() => useCharacters(1, ''));

    expect(result.current.loading).toBe(true);
    expect(result.current.characters).toEqual([]);
    expect(result.current.totalPages).toBe(0);
  });

  it('returns characters after a successful load', async () => {
    stubFetchResolved({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockResponse),
    });

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.characters).toEqual([rick]);
    expect(result.current.totalPages).toBe(1);
    expect(result.current.error).toBeNull();
  });

  it('returns an error message when the API responds with 500', async () => {
    stubFetchResolved({ ok: false, status: 500 });

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Failed to load characters: 500');
    expect(result.current.characters).toEqual([]);
    expect(result.current.totalPages).toBe(0);
  });
});

describe('useCharacters params', () => {
  it('makes a new request and aborts the previous one when params change', async () => {
    const fetchMock = stubFetchResolved({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockResponse),
    });

    const { result, rerender } = renderHook(({ page, search }) => useCharacters(page, search), {
      initialProps: { page: 1, search: '' },
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    rerender({ page: 2, search: 'rick' });

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const urls = fetchMock.mock.calls.map(([url]) => url);
    expect(urls).toEqual([`${API_URL}?page=1`, `${API_URL}?page=2&name=rick`]);

    const [firstInit, secondInit] = fetchMock.mock.calls.map(
      ([, init]) => init as RequestInit | undefined,
    );
    expect(firstInit?.signal?.aborted).toBe(true);
    expect(secondInit?.signal?.aborted).toBe(false);
  });
});
