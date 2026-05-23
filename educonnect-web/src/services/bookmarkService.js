import { api, isMockMode, parseApiData } from './api.js';
import { getMockBookmarks, setMockBookmarks, getMockOpportunities } from './mockStore.js';
import { getOpportunityById } from './opportunityService.js';
import { normalizeOpportunity } from './mappers.js';

export async function listMyBookmarks() {
  if (isMockMode) {
    const ids = getMockBookmarks();
    return ids.map((id) => getMockOpportunities().find((opportunity) => String(opportunity.id) === String(id))).filter(Boolean).map(normalizeOpportunity);
  }

  const response = await api.get('/api/v1/bookmarks/me');
  const data = parseApiData(response.data);
  return (Array.isArray(data) ? data : data?.items || []).map(normalizeOpportunity);
}

export async function isBookmarkedByMe(opportunityId) {
  if (isMockMode) {
    return getMockBookmarks().some((id) => String(id) === String(opportunityId));
  }

  const bookmarks = await listMyBookmarks();
  return bookmarks.some((item) => String(item.id) === String(opportunityId));
}

export async function bookmarkOpportunity(opportunityId) {
  if (isMockMode) {
    const current = getMockBookmarks();
    if (!current.some((item) => String(item) === String(opportunityId))) {
      setMockBookmarks([...current, String(opportunityId)]);
    }
    return getOpportunityById(opportunityId);
  }

  const response = await api.post(`/api/v1/opportunities/${opportunityId}/bookmark`);
  return parseApiData(response.data);
}

export async function unbookmarkOpportunity(opportunityId) {
  if (isMockMode) {
    setMockBookmarks(getMockBookmarks().filter((item) => String(item) !== String(opportunityId)));
    return { success: true };
  }

  const response = await api.delete(`/api/v1/opportunities/${opportunityId}/bookmark`);
  return parseApiData(response.data);
}
