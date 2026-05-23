import { mockUsers, studentProfiles } from '../data/mockUsers.js';
import { mockOpportunities } from '../data/mockOpportunities.js';
import { mockApplications } from '../data/mockApplications.js';
import { mockBookmarks } from '../data/mockBookmarks.js';

const keys = {
  users: 'educonnect.mock.users',
  studentProfiles: 'educonnect.mock.studentProfiles',
  opportunities: 'educonnect.mock.opportunities',
  applications: 'educonnect.mock.applications',
  bookmarks: 'educonnect.mock.bookmarks',
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readJson(key, seed) {
  if (typeof window === 'undefined') return clone(seed);
  const stored = window.localStorage.getItem(key);
  if (!stored) {
    window.localStorage.setItem(key, JSON.stringify(seed));
    return clone(seed);
  }
  try {
    return JSON.parse(stored);
  } catch {
    window.localStorage.setItem(key, JSON.stringify(seed));
    return clone(seed);
  }
}

function writeJson(key, value) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getMockUsers() {
  return readJson(keys.users, mockUsers);
}

export function setMockUsers(users) {
  writeJson(keys.users, users);
}

export function getMockStudentProfiles() {
  return readJson(keys.studentProfiles, studentProfiles);
}

export function setMockStudentProfiles(profiles) {
  writeJson(keys.studentProfiles, profiles);
}

export function getMockOpportunities() {
  return readJson(keys.opportunities, mockOpportunities);
}

export function setMockOpportunities(opportunities) {
  writeJson(keys.opportunities, opportunities);
}

export function getMockApplications() {
  return readJson(keys.applications, mockApplications);
}

export function setMockApplications(applications) {
  writeJson(keys.applications, applications);
}

export function getMockBookmarks() {
  return readJson(keys.bookmarks, mockBookmarks);
}

export function setMockBookmarks(bookmarks) {
  writeJson(keys.bookmarks, bookmarks);
}
