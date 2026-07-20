import { API_BASE_URL } from './config';
import { normalizeApiError } from './apiError';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

type HeadersLike = Record<string, string> | Headers;

type HttpClientOptions = {
  method?: HttpMethod;
  headers?: HeadersLike;
  body?: string;
  signal?: AbortSignal;
};

export async function httpClient<T>(
  path: string,
  options: HttpClientOptions = {}
): Promise<{ data: T; headers: Headers; status: number; requestId?: string }> {
  const url = `${API_BASE_URL}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {})
    }
  });

  const requestId = response.headers.get('x-request-id') ?? undefined;
  const contentType = response.headers.get('content-type') ?? '';
  const hasBody = contentType.includes('application/json') || contentType.includes('text/plain');

  let payload: unknown = null;
  if (hasBody) {
    const responseText = await response.text();
    if (responseText) {
      try {
        payload = JSON.parse(responseText);
      } catch {
        payload = responseText;
      }
    }
  }

  if (!response.ok) {
    throw normalizeApiError(payload, response.status, requestId);
  }

  if (response.status === 204) {
    return { data: undefined as T, headers: response.headers, status: response.status, requestId };
  }

  return { data: (payload as T) ?? ({} as T), headers: response.headers, status: response.status, requestId };
}
