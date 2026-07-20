import { describe, expect, it } from 'vitest';
import { normalizeApiError } from './apiError';

describe('normalizeApiError', () => {
  it('tratamento de erro { erro }', () => {
    const result = normalizeApiError({ erro: 'Filme não encontrado.' }, 404, 'req-1');
    expect(result.message).toBe('Filme não encontrado.');
    expect(result.status).toBe(404);
  });

  it('tratamento de erro { erros }', () => {
    const result = normalizeApiError({ erros: ['O título é obrigatório.'] }, 400, 'req-2');
    expect(result.message).toBe('O título é obrigatório.');
    expect(result.details).toEqual(['O título é obrigatório.']);
  });
});
