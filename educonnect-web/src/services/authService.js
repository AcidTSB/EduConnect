import { api, isMockMode, parseApiData } from './api.js';
import { getDashboardPath, normalizeRole } from '../utils/roles.js';
import { demoAccounts } from '../data/mockUsers.js';
import { normalizeAuthSession, normalizeAuthUser } from './mappers.js';

function createMockSession(roleHint = 'STUDENT', email = 'student@educonnect.local') {
  const normalizedRole = normalizeRole(roleHint);
  const roleKey = normalizedRole.toLowerCase();
  const account = demoAccounts[roleKey] ?? demoAccounts.student;

  return {
    accessToken: `mock-token-${roleKey}`,
    user: {
      id: `${roleKey}-demo`,
      fullName: account.name,
      name: account.name,
      email,
      role: normalizedRole,
    },
  };
}

export async function login(credentials) {
  if (isMockMode) {
    return createMockSession(credentials?.role || 'STUDENT', credentials?.email);
  }

  const { role: _role, ...loginPayload } = credentials || {};
  const response = await api.post('/api/v1/auth/login', loginPayload);
  const data = parseApiData(response.data);
  return normalizeAuthSession(data);
}

export async function register(payload) {
  if (isMockMode) {
    return {
      success: true,
      message: 'Registered successfully',
      data: normalizeAuthUser({
        id: 'mock-user',
        fullName: payload.fullName,
        email: payload.email,
        role: payload.role,
      }),
    };
  }

  const response = await api.post('/api/v1/auth/register', payload);
  const data = parseApiData(response.data);
  return {
    success: true,
    message: response.data?.message || 'Registered successfully',
    data: normalizeAuthUser(data),
  };
}

export async function getCurrentUser() {
  if (isMockMode) {
    return normalizeAuthUser(createMockSession('STUDENT').user);
  }

  try {
    const response = await api.get('/api/v1/auth/me');
    return normalizeAuthUser(parseApiData(response.data));
  } catch (error) {
    if (error?.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

export function getDashboardRedirectPath(role) {
  return getDashboardPath(role);
}
