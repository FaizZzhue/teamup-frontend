import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '@/constants/config';
import { clearAuthToken, getAuthToken } from './auth-storage';

export class ApiError extends Error {
  readonly status: number;
  readonly detail?: string[];

  constructor(status: number, message: string, detail?: string[]) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  auth?: boolean;
  signal?: AbortSignal;
}

type UnauthorizedListener = () => void;
let onUnauthorized: UnauthorizedListener | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedListener | null): void {
  onUnauthorized = handler;
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, query, auth = true, signal } = options;

  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  if (auth) {
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  let timedOut = false;
  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onExternalAbort, { once: true });
  }
  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(buildUrl(path, query), { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, signal: controller.signal });

    if (response.status === 204) {
      return undefined as T;
    }

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      const message =
        (payload && typeof payload.message === 'string' && payload.message) ||
        (payload && typeof payload.pesan === 'string' && payload.pesan) ||
        `Permintaan gagal dengan status ${response.status}`;
      const detail = payload && Array.isArray(payload.detail) ? payload.detail : undefined;

      if (response.status === 401 && auth && getAuthToken()) {
        clearAuthToken();
        onUnauthorized?.();
      }

      throw new ApiError(response.status, message, detail);
    }

    return payload as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      if (!timedOut && signal?.aborted) throw err;
      throw new ApiError(408, 'Permintaan melebihi batas waktu. Periksa koneksi ke server backend.');
    }
    throw new ApiError(0, 'Tidak dapat terhubung ke server TEAMUP. Pastikan backend berjalan di ' + API_BASE_URL);
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}

export function getErrorMessage(error: unknown, fallback = 'Terjadi kesalahan. Silakan coba lagi.'): string {
  if (error instanceof ApiError) {
    return error.detail && error.detail.length > 0 ? `${error.message}: ${error.detail.join(', ')}` : error.message;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
