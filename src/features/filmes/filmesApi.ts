import { httpClient } from '../../shared/api/httpClient';
import type { Filme, FilmeInput, FilmesListResponse } from './types';

function buildQueryString(params: Record<string, string | number | undefined>) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      searchParams.set(key, String(value));
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

export async function getHealth(): Promise<{ mensagem: string }> {
  return httpClient<{ mensagem: string }>('/').then((response) => response.data);
}

export async function getFilmes(page = 1, limit = 100): Promise<FilmesListResponse> {
  const response = await httpClient<Filme[]>(`/filmes${buildQueryString({ page, limit })}`);
  const total = Number(response.headers.get('x-total-count') ?? '0');
  const currentPage = Number(response.headers.get('x-page') ?? page);
  const currentLimit = Number(response.headers.get('x-limit') ?? limit);

  return {
    data: response.data,
    total,
    page: currentPage,
    limit: currentLimit
  };
}

export async function getFilmeById(id: number): Promise<Filme> {
  return httpClient<Filme>(`/filmes/${id}`).then((response) => response.data);
}

export async function createFilme(payload: FilmeInput): Promise<Filme> {
  return httpClient<Filme>('/filmes', { method: 'POST', body: JSON.stringify(payload) }).then(
    (response) => response.data
  );
}

export async function updateFilme(id: number, payload: FilmeInput): Promise<Filme> {
  return httpClient<Filme>(`/filmes/${id}`, { method: 'PUT', body: JSON.stringify(payload) }).then(
    (response) => response.data
  );
}

export async function deleteFilme(id: number): Promise<void> {
  await httpClient<void>(`/filmes/${id}`, { method: 'DELETE' });
}
