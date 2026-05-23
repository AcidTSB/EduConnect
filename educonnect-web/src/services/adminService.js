import { api, isMockMode, parseApiData } from './api.js';
import { getMockUsers, getMockOpportunities, getMockApplications } from './mockStore.js';
import { normalizeOpportunity, normalizeApplication, normalizeUser } from './mappers.js';

function normalizeAdminUser(user) {
  const normalized = normalizeUser(user);
  return {
    ...normalized,
    name: user.name || user.fullName || user.email || normalized.email,
    fullName: user.fullName || user.name || user.email || normalized.email,
    status: user.status || (String(user.enabled).toLowerCase() === 'false' ? 'Inactive' : 'Active'),
    createdAt: user.createdAt || null,
    role: String(normalized.role || user.role || '').toLowerCase(),
  };
}

export async function listAdminUsers() {
  if (isMockMode) {
    return getMockUsers().map(normalizeAdminUser);
  }

  const response = await api.get('/api/v1/admin/users');
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeAdminUser);
}

export async function listAdminOpportunities() {
  if (isMockMode) {
    return getMockOpportunities().map(normalizeOpportunity);
  }

  const response = await api.get('/api/v1/admin/opportunities');
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeOpportunity);
}

export async function listAdminApplications() {
  if (isMockMode) {
    return getMockApplications().map(normalizeApplication);
  }

  const response = await api.get('/api/v1/admin/applications');
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeApplication);
}
