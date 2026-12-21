import { describe, expect, it } from 'vitest';
import { validateCharacterSearch } from './route';

describe('validateCharacterSearch', () => {
  it('parses a valid page and keeps the search string', () => {
    expect(validateCharacterSearch({ page: '2', search: 'rick' })).toEqual({
      page: 2,
      search: 'rick',
    });
  });

  it('treats page 0 as undefined (page must be positive)', () => {
    expect(validateCharacterSearch({ page: '0', search: 'morty' })).toEqual({
      page: undefined,
      search: 'morty',
    });
  });

  it('treats a negative page as undefined and a non-string search as empty', () => {
    expect(validateCharacterSearch({ page: '-1', search: 123 })).toEqual({
      page: undefined,
      search: '',
    });
  });

  it('treats a fractional page as undefined and an undefined search as empty', () => {
    expect(validateCharacterSearch({ page: '1.5', search: undefined })).toEqual({
      page: undefined,
      search: '',
    });
  });

  it('treats a missing page as undefined', () => {
    expect(validateCharacterSearch({ search: 'rick' })).toEqual({
      page: undefined,
      search: 'rick',
    });
  });
});
