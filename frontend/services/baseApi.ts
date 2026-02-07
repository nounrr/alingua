// Service de base pour gérer les appels API
// Prefer Vite env vars VITE_API_BASE_URL and VITE_BACKEND_URL; fall back to localhost for dev.
export const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
export const BACKEND_URL = (import.meta as any).env?.VITE_BACKEND_URL || 'http://127.0.0.1:8000';

// Network error identification helpers
export const NETWORK_ERROR_PREFIX = 'NETWORK_UNREACHABLE';
const DEFAULT_TIMEOUT_MS = 8000; // 8s timeout for API calls

// Fonction utilitaire pour construire l'URL complète d'une image de profil
export const getProfileImageUrl = (profilePicture: string | null | undefined): string => {
  if (!profilePicture) {
    return '/default-avatar.png';
  }
  
  // Si l'URL commence déjà par http, la retourner telle quelle
  if (profilePicture.startsWith('http')) {
    return profilePicture;
  }
  
  // Construire l'URL complète avec le backend et ajouter cache-busting
  const baseUrl = `${BACKEND_URL}/storage/${profilePicture}`;
  const cacheBuster = `?v=${Date.now()}`;
  return baseUrl + cacheBuster;
};

// Build full URL for a course image stored with relative path in storage (e.g., courses/filename.jpg)
export const getCourseImageUrl = (imagePath: string | null | undefined): string => {
  if (!imagePath) {
    return 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop';
  }
  if (imagePath.startsWith('http')) {
    return imagePath; // already absolute
  }
  return `${BACKEND_URL}/storage/${imagePath}`;
};

// Build full URL for a revision image stored with relative path in storage (e.g., revisions/filename.jpg)
export const getRevisionImageUrl = (imagePath: string | null | undefined): string => {
  if (!imagePath) {
    return 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop';
  }
  if (imagePath.startsWith('http')) {
    return imagePath; // already absolute
  }
  return `${BACKEND_URL}/storage/${imagePath}`;
};

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export class BaseApiService {
  protected getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('auth_token');
    console.log('🔵 Auth token found:', token ? 'YES' : 'NO', token ? token.substring(0, 20) + '...' : 'N/A');
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  }

  protected getUploadHeaders(): HeadersInit {
    const token = localStorage.getItem('auth_token');
    return {
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  }

  protected async handleApiError(response: Response): Promise<never> {
    // Try to parse JSON, else fallback to text/HTML snippets
    try {
      const error: ApiError = await response.json();
      throw new Error(error.message || `API request failed with status ${response.status}`);
    } catch {
      try {
        const txt = await response.text();
        const snippet = txt?.slice(0, 200) || '';
        throw new Error(`API request failed (status ${response.status}). Body: ${snippet}`);
      } catch {
        throw new Error(`API request failed (status ${response.status}).`);
      }
    }
  }

  protected async makeRequest<T>(
    url: string,
    options: RequestInit = {},
    timeoutMs: number = DEFAULT_TIMEOUT_MS
  ): Promise<T> {
    const fullUrl = `${API_BASE_URL}${url}`;
    console.log('🌐 API REQUEST =>', fullUrl, options.method || 'GET');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const mergedHeaders: HeadersInit = {
        ...this.getAuthHeaders(),
        ...(options.headers as any || {}),
      };
      const response = await fetch(fullUrl, {
        ...options,
        headers: mergedHeaders,
        signal: controller.signal,
      });
      clearTimeout(timeout);
      console.log('🌐 API RESPONSE STATUS <=', response.status, fullUrl);

      if (!response.ok) {
        try {
          const clone = response.clone();
          const txt = await clone.text();
          console.warn('🚨 API ERROR BODY:', txt);
        } catch {}
        if (response.status === 401) {
          // Token invalid / expired: cleanup + redirect (no extra network request)
          localStorage.removeItem('auth_token');
          try { sessionStorage.setItem('postLoginRedirect', window.location.hash || '#/'); } catch {}
          if (!window.location.hash.includes('login')) {
            window.location.hash = '#/login';
          }
        }
        // Delegate to robust error handler (handles HTML bodies too)
        await this.handleApiError(response);
      }

      const json = await response.json();
      console.log('📦 API JSON <=', fullUrl, json);
      return json;
    } catch (err: any) {
      clearTimeout(timeout);
      // Network-level issues (connection refused / CORS / timeout / abort)
      if (err?.name === 'AbortError') {
        throw new Error(`${NETWORK_ERROR_PREFIX}: Request timed out after ${timeoutMs}ms (backend not responding at ${BACKEND_URL}).`);
      }
      if (err?.message?.includes('Failed to fetch') || err?.code === 'ECONNREFUSED') {
        throw new Error(`${NETWORK_ERROR_PREFIX}: Unable to reach backend at ${BACKEND_URL}. Make sure Laravel server is running (php artisan serve) and port 8000 is open.`);
      }
      console.error('🔌 Unexpected network error:', err);
      throw err;
    }
  }

  protected async makeUploadRequest<T>(
    url: string, 
    formData: FormData
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers: this.getUploadHeaders(),
      body: formData,
    });

    if (!response.ok) {
      await this.handleApiError(response);
    }

    return response.json();
  }
}