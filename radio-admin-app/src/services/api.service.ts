import { API_BASE_URL, STORAGE_KEYS } from '../constants/app.constants';
import { storageService } from './storage.service';

interface ApiRequestOptions extends RequestInit {
  requiresAuth?: boolean;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

async function buildHeaders(
  customHeaders?: HeadersInit,
  requiresAuth?: boolean
): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  if (customHeaders) {
    Object.assign(headers, customHeaders as Record<string, string>);
  }

  if (requiresAuth) {
    const token = await storageService.getItem(STORAGE_KEYS.token);

    if (!token) {
      throw new Error('No hay sesión activa');
    }

    headers.Authorization = `Bearer ${token}`;
  }


  return headers;
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse | string;

    if (typeof errorData === 'string') {
      throw new Error(errorData || 'Error en la petición');
    }

    if (errorData?.errors) {
      const firstField = Object.keys(errorData.errors)[0];
      const firstMessage = errorData.errors[firstField]?.[0];
      throw new Error(firstMessage || errorData.message || 'Error de validación');
    }

    throw new Error(errorData?.message || 'Error en la petición');
  }

  return data as T;
}

export async function apiService<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { requiresAuth = false, headers, ...restOptions } = options;

  const finalHeaders = await buildHeaders(headers, requiresAuth);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...restOptions,
    headers: finalHeaders,
  });

  console.log('API URL =>', `${API_BASE_URL}${endpoint}`);


  return parseResponse<T>(response);
}