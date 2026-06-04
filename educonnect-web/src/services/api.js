import axios from 'axios';
import { clearStoredSession, getStoredAccessToken } from './authStorage.js';
import { unwrapErrorMessage, unwrapPageResponse, unwrapResponse } from './response.js';

export const isMockMode = String(import.meta.env.VITE_USE_MOCK).toLowerCase() !== 'false';

const baseURL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? '' : 'http://localhost:8080');

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

api.interceptors.request.use((config) => {
  const url = config.url || '';
  const isPublicAuthEndpoint =
    url.includes('/auth/login') || url.includes('/auth/register');

  const token = getStoredAccessToken();

  if (token && !isPublicAuthEndpoint) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      clearStoredSession();
      if (typeof unauthorizedHandler === 'function') {
        unauthorizedHandler(error);
      } else if (typeof window !== 'undefined') {
        window.location.assign('/login');
      }
    }
    error.message = unwrapErrorMessage(error, error.message);
    return Promise.reject(error);
  },
);

export function parseApiData(payload) {
  return unwrapResponse(payload);
}

export function parsePageData(payload) {
  return unwrapPageResponse(payload);
}
