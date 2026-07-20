export type ApiErrorShape = {
  erro?: string;
  erros?: string[];
};

export type ApiErrorDetails = {
  message: string;
  status: number;
  requestId?: string;
  details?: string[];
};

export function normalizeApiError(payload: unknown, status: number, requestId?: string): ApiErrorDetails {
  const fallback = 'Não foi possível completar a solicitação.';

  if (typeof payload === 'object' && payload !== null) {
    const candidate = payload as ApiErrorShape;
    if (candidate.erro) {
      return { message: candidate.erro, status, requestId };
    }

    if (candidate.erros && candidate.erros.length > 0) {
      return {
        message: candidate.erros[0],
        status,
        requestId,
        details: candidate.erros
      };
    }
  }

  if (status === 429) {
    return {
      message: 'Muitas tentativas. Tente novamente em alguns instantes.',
      status,
      requestId
    };
  }

  if (status === 404) {
    return {
      message: 'Recurso não encontrado.',
      status,
      requestId
    };
  }

  return { message: fallback, status, requestId };
}
