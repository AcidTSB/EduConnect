const AUTH_TOKEN_KEY = 'educonnect.accessToken';
const AUTH_USER_KEY = 'educonnect.user';
export const AUTH_CHANGE_EVENT = 'educonnect-auth-change';

function safeParse(value) {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function emitAuthChange() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getStoredAccessToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getStoredUser() {
  if (typeof window === 'undefined') return null;
  return safeParse(window.localStorage.getItem(AUTH_USER_KEY));
}

export function getStoredSession() {
  return {
    accessToken: getStoredAccessToken(),
    user: getStoredUser(),
  };
}

export function setStoredSession(session) {
  if (typeof window === 'undefined') return;
  if (session?.accessToken) {
    window.localStorage.setItem(AUTH_TOKEN_KEY, session.accessToken);
  }
  if (session?.user) {
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(session.user));
  }
  emitAuthChange();
}

export function clearStoredSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
  emitAuthChange();
}
