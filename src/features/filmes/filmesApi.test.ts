import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { getFilmes } from './filmesApi';

describe('filmesApi', () => {
  const originalFetch = window.fetch;

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.fetch = originalFetch;
  });

  it('lê os headers de paginação', async () => {
    const fetchMock = vi.mocked(window.fetch);
    fetchMock.mockResolvedValue({
      ok: true,
      headers: new Headers({
        'x-total-count': '42',
        'x-page': '3',
        'x-limit': '20'
      }),
      status: 200,
      text: async () => '[]'
    } as Response);

    const response = await getFilmes(3, 20);

    expect(response.total).toBe(42);
    expect(response.page).toBe(3);
    expect(response.limit).toBe(20);
  });
});
