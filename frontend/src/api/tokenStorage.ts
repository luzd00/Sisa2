import { AuthTokens } from '../types/auth';

const LEGACY_MOCK_KEYS = [
  'sisa_ifce_native_users_v2',
  'sisa_ifce_native_session_v3',
  'sisa_ifce_explicit_logout_v3',
  'sisa_ifce_native_events_v3',
  'sisa_ifce_native_certificates_v3',
];
const LEGACY_SESSION_KEYS = ['sisa_api_refresh_token'];

let memoryAccessToken: string | null = null;
let memoryRefreshToken: string | null = null;
let unauthorizedListeners: Array<() => void> = [];

export function cleanupLegacyMockStorage(): void {
  try {
    for (const key of LEGACY_MOCK_KEYS) {
      window.localStorage.removeItem(key);
    }
    for (const key of LEGACY_SESSION_KEYS) {
      window.sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access restriction
  }
}

export function getAccessToken(): string | null {
  return memoryAccessToken;
}

export function getRefreshToken(): string | null {
  return memoryRefreshToken;
}

export function setAuthTokens(tokens: Partial<AuthTokens>): void {
  if (typeof tokens.access === 'string' && tokens.access.length > 0) {
    memoryAccessToken = tokens.access;
  }
  if (typeof tokens.refresh === 'string' && tokens.refresh.length > 0) {
    memoryRefreshToken = tokens.refresh;
  }
}

export function clearAuthTokens(): void {
  memoryAccessToken = null;
  memoryRefreshToken = null;
}

export function subscribeUnauthorized(listener: () => void): () => void {
  unauthorizedListeners.push(listener);
  return () => {
    unauthorizedListeners = unauthorizedListeners.filter((l) => l !== listener);
  };
}

export function notifyUnauthorized(): void {
  for (const listener of unauthorizedListeners) {
    listener();
  }
}
