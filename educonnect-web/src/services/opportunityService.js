import { api, isMockMode, parseApiData, parsePageData } from './api.js';
import { getMockOpportunities, setMockOpportunities } from './mockStore.js';
import { normalizeOpportunity, toOpportunityRequestPayload } from './mappers.js';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function applyOpportunityFilters(items, filters = {}) {
  return items.filter((item) => {
    const keyword = String(filters.keyword || '').toLowerCase();
    const matchesKeyword = !keyword || [item.title, item.provider, item.description].join(' ').toLowerCase().includes(keyword);
    const matchesType = !filters.type || filters.type === 'All' || item.type === filters.type;
    const matchesMajor = !filters.major || filters.major === 'All' || item.major === filters.major;
    const matchesMode = !filters.mode || filters.mode === 'All' || (filters.mode === 'Online' ? item.isOnline : !item.isOnline);
    const matchesDeadline = !filters.deadline || item.deadline <= filters.deadline;
    const skills = String(filters.skills || '').toLowerCase();
    const matchesSkills = !skills || item.skills.join(' ').toLowerCase().includes(skills);
    return matchesKeyword && matchesType && matchesMajor && matchesMode && matchesDeadline && matchesSkills;
  });
}

function applyClientOnlyFilters(items, filters = {}) {
  return items.filter((item) => {
    const mode = String(filters.mode || '').toLowerCase();
    const skills = String(filters.skills || '').toLowerCase();
    const matchesMode = !mode || mode === 'all' || (mode === 'online' ? item.isOnline : mode === 'in-person' ? !item.isOnline : true);
    const matchesSkills = !skills || item.requiredSkills.join(' ').toLowerCase().includes(skills);
    return matchesMode && matchesSkills;
  });
}

function toOpportunityTypeEnum(value) {
  const normalized = String(value || '').trim();
  const mapping = {
    Scholarship: 'SCHOLARSHIP',
    Course: 'COURSE',
    'Exchange Program': 'EXCHANGE_PROGRAM',
    'Research Internship': 'RESEARCH_INTERNSHIP',
    Competition: 'COMPETITION',
    Grant: 'GRANT',
  };

  return mapping[normalized] || normalized.replace(/\s+/g, '_').toUpperCase();
}

export async function getOpportunities(filters = {}) {
  if (isMockMode) {
    return applyClientOnlyFilters(applyOpportunityFilters(getMockOpportunities(), filters), filters).map(normalizeOpportunity);
  }

  const params = new URLSearchParams();
  const keyword = filters.keyword || filters.search || '';
  if (keyword) params.set('keyword', keyword);
  if (filters.type && filters.type !== 'All') params.set('type', toOpportunityTypeEnum(filters.type));
  if (filters.major && filters.major !== 'All') params.set('major', filters.major);
  if (filters.deadlineBefore || filters.deadline) params.set('deadlineBefore', filters.deadlineBefore || filters.deadline);

  const response = await api.get('/api/v1/opportunities', { params });
  const page = parsePageData(response.data);
  return applyClientOnlyFilters(page.content, filters).map(normalizeOpportunity);
}

export async function getOpportunityById(id) {
  if (isMockMode) {
    const opportunity = getMockOpportunities().find((item) => String(item.id) === String(id));
    if (!opportunity) throw new Error('Opportunity not found');
    return normalizeOpportunity(clone(opportunity));
  }

  const response = await api.get(`/api/v1/opportunities/${id}`);
  return normalizeOpportunity(parseApiData(response.data));
}

export async function createOpportunity(payload) {
  if (isMockMode) {
    const opportunities = getMockOpportunities();
    const nextOpportunity = {
      id: `opp-${Date.now()}`,
      applications: 0,
      status: 'Draft',
      ...payload,
    };
    const nextList = [nextOpportunity, ...opportunities];
    setMockOpportunities(nextList);
    return nextOpportunity;
  }

  const response = await api.post('/api/v1/opportunities', toOpportunityRequestPayload(payload));
  return normalizeOpportunity(parseApiData(response.data));
}

export async function updateOpportunity(id, payload) {
  if (isMockMode) {
    const updated = getMockOpportunities().map((item) => (String(item.id) === String(id) ? { ...item, ...payload } : item));
    setMockOpportunities(updated);
    return updated.find((item) => String(item.id) === String(id));
  }

  const response = await api.put(`/api/v1/opportunities/${id}`, toOpportunityRequestPayload(payload));
  return normalizeOpportunity(parseApiData(response.data));
}

export async function deleteOpportunity(id) {
  if (isMockMode) {
    setMockOpportunities(getMockOpportunities().filter((item) => String(item.id) !== String(id)));
    return { success: true };
  }

  const response = await api.delete(`/api/v1/opportunities/${id}`);
  return parseApiData(response.data);
}
