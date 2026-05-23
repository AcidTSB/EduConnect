import { api, isMockMode, parseApiData } from './api.js';
import { getStoredUser } from './authStorage.js';
import { getMockApplications, setMockApplications } from './mockStore.js';
import { normalizeApplication } from './mappers.js';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export async function applyToOpportunity(opportunityId, payload = {}) {
  if (isMockMode) {
    const currentUser = getStoredUser() || {};
    const applications = getMockApplications();
    const opportunityApplication = {
      id: `app-${Date.now()}`,
      opportunityId,
      opportunityTitle: payload.opportunityTitle || 'Opportunity',
      provider: payload.provider || 'Provider',
      studentName: currentUser.fullName || currentUser.name || 'Student',
      email: currentUser.email || 'student@example.com',
      major: payload.major || 'Computer Science',
      gpa: payload.gpa || '3.50',
      skills: payload.skills || [],
      status: 'Pending',
      appliedAt: new Date().toISOString().slice(0, 10),
      university: payload.university || 'EduConnect University',
    };
    setMockApplications([opportunityApplication, ...applications]);
    return clone(opportunityApplication);
  }

  const response = await api.post(`/api/v1/opportunities/${opportunityId}/apply`);
  return normalizeApplication(parseApiData(response.data));
}

export async function listMyApplications() {
  if (isMockMode) {
    const currentUser = getStoredUser();
    return getMockApplications().filter((item) => !currentUser?.email || item.email === currentUser.email).map(normalizeApplication);
  }

  const response = await api.get('/api/v1/applications/me');
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeApplication);
}

export async function listOpportunityApplications(opportunityId) {
  if (isMockMode) {
    return getMockApplications().filter((item) => String(item.opportunityId) === String(opportunityId)).map(normalizeApplication);
  }

  const response = await api.get(`/api/v1/opportunities/${opportunityId}/applications`);
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeApplication);
}
