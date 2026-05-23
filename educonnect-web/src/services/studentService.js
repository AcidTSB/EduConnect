import { api, isMockMode, parseApiData } from './api.js';
import { getStoredUser } from './authStorage.js';
import { getMockStudentProfiles, setMockStudentProfiles } from './mockStore.js';
import { normalizeStudentProfile, toStudentProfileRequestPayload } from './mappers.js';

function getFallbackProfile() {
  const currentUser = getStoredUser();
  const profiles = getMockStudentProfiles();
  return profiles.find((profile) => profile.email === currentUser?.email) ?? profiles[0] ?? null;
}

export async function getMyProfile() {
  if (isMockMode) {
    return normalizeStudentProfile(getFallbackProfile());
  }

  const response = await api.get('/api/v1/students/me');
  return normalizeStudentProfile(parseApiData(response.data));
}

export async function createMyProfile(payload) {
  if (isMockMode) {
    const profiles = getMockStudentProfiles();
    const currentUser = getStoredUser();
    const nextProfile = { ...profiles[0], ...payload, email: currentUser?.email || profiles[0]?.email };
    setMockStudentProfiles([nextProfile, ...profiles.slice(1)]);
    return nextProfile;
  }

  const response = await api.post('/api/v1/students/me', toStudentProfileRequestPayload(payload));
  return normalizeStudentProfile(parseApiData(response.data));
}

export async function updateMyProfile(payload) {
  if (isMockMode) {
    const profiles = getMockStudentProfiles();
    const currentUser = getStoredUser();
    const index = profiles.findIndex((profile) => profile.email === currentUser?.email);
    const updatedProfile = { ...(profiles[index] ?? profiles[0]), ...payload };
    if (index >= 0) {
      profiles[index] = updatedProfile;
    }
    setMockStudentProfiles(profiles);
    return updatedProfile;
  }

  const response = await api.put('/api/v1/students/me', toStudentProfileRequestPayload(payload));
  return normalizeStudentProfile(parseApiData(response.data));
}
