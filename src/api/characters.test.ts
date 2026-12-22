import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacter, getCharacters, type Character } from './characters';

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

const charactersResponse = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [rick],
};

function mockFetch(response: MockResponse) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function mockSuccessfulFetch(data: unknown) {
  return mockFetch({
    ok: true,
    status: 200,
    json: () => Promise.resolve(data),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCharacters', () => {
  it('returns characters from a successful response', async () => {
    const fetchMock = mockSuccessfulFetch(charactersResponse);

    const data = await getCharacters(1, '');

    expect(data).toEqual(charactersResponse);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}?page=1`, {
      signal: undefined,
    });
  });

  it('adds the name parameter when search is not empty', async () => {
    const fetchMock = mockSuccessfulFetch(charactersResponse);

    await getCharacters(2, 'rick sanchez');

    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}?page=2&name=rick+sanchez`, {
      signal: undefined,
    });
  });

  it('passes the abort signal to fetch', async () => {
    const fetchMock = mockSuccessfulFetch(charactersResponse);
    const controller = new AbortController();

    await getCharacters(1, '', controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}?page=1`, {
      signal: controller.signal,
    });
  });
});

describe('getCharacters error handling', () => {
  it('returns an empty response on 404', async () => {
    mockFetch({ ok: false, status: 404 });

    const data = await getCharacters(1, 'nobody');

    expect(data).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
  });

  it('throws on other error statuses', async () => {
    mockFetch({ ok: false, status: 500 });

    await expect(getCharacters(1, '')).rejects.toThrow('Failed to load characters: 500');
  });
});

describe('getCharacter', () => {
  it('returns a character by id', async () => {
    const fetchMock = mockSuccessfulFetch(rick);

    const data = await getCharacter(1);

    expect(data).toEqual(rick);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/1`, {
      signal: undefined,
    });
  });

  it("throws 'Character not found' on 404", async () => {
    mockFetch({ ok: false, status: 404 });

    await expect(getCharacter(999)).rejects.toThrow('Character not found');
  });

  it('throws on other error statuses', async () => {
    mockFetch({ ok: false, status: 500 });

    await expect(getCharacter(1)).rejects.toThrow('Failed to load character: 500');
  });
});
