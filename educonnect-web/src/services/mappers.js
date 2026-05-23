import { normalizeRole as normalizeRoleCode, toClientRole } from '../utils/roles.js';

const opportunityStatusMap = {
  DRAFT: 'Draft',
  PUBLISHED: 'Open',
  HIDDEN: 'Draft',
  CLOSED: 'Closed',
  Open: 'Open',
  Draft: 'Draft',
  Closed: 'Closed',
};

const applicationStatusMap = {
  PENDING: 'Pending',
  REVIEWED: 'Reviewed',
  ACCEPTED: 'Accepted',
  REJECTED: 'Rejected',
  Pending: 'Pending',
  Reviewed: 'Reviewed',
  Accepted: 'Accepted',
  Rejected: 'Rejected',
};

const opportunityTypeMap = {
  SCHOLARSHIP: 'Scholarship',
  COURSE: 'Course',
  EXCHANGE_PROGRAM: 'Exchange Program',
  RESEARCH_INTERNSHIP: 'Research Internship',
  COMPETITION: 'Competition',
  GRANT: 'Grant',
};

function toArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (value instanceof Set) return Array.from(value);
  return [value];
}

function titleCase(value) {
  if (!value) return '';
  return String(value)
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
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

export function normalizeRole(role) {
  const normalized = normalizeRoleCode(role).replace(/^ROLE_/, '');
  return normalized || '';
}

export function normalizeAuthUser(user) {
  if (!user) return null;

  const role = normalizeRole(user.role) || toClientRole(user.role);
  const fullName = user.fullName || user.name || user.full_name || user.email || '';

  return {
    id: user.id,
    fullName,
    name: user.name || fullName,
    email: user.email || '',
    role,
  };
}

export function normalizeAuthSession(payload) {
  if (!payload) return null;

  const accessToken = payload.accessToken || payload.token || payload.jwt || null;
  const user = payload.user || {
    id: payload.userId ?? payload.id,
    email: payload.email,
    role: payload.role,
    fullName: payload.fullName || payload.name,
  };

  return {
    accessToken,
    user: normalizeAuthUser(user),
  };
}

export function normalizeUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    email: user.email || '',
    role: normalizeRole(user.role) || toClientRole(user.role),
  };
}

export function normalizeStudentProfile(profile) {
  if (!profile) return null;

  return {
    id: profile.id,
    fullName: profile.fullName || profile.name || '',
    email: profile.email || profile.user?.email || '',
    university: profile.university || '',
    major: profile.major || '',
    graduationYear: profile.graduationYear ?? '',
    gpa: profile.gpa ?? '',
    skills: toArray(profile.skills),
    bio: profile.bio || '',
  };
}

export function normalizeOpportunity(opportunity) {
  if (!opportunity) return null;

  const providerName = opportunity.providerName || opportunity.organizationName || opportunity.provider?.name || opportunity.provider || '';
  const type = opportunityTypeMap[String(opportunity.type).toUpperCase()] || titleCase(opportunity.type);
  const status = opportunityStatusMap[String(opportunity.status)] || titleCase(opportunity.status);
  const requiredSkills = toArray(opportunity.requiredSkills || opportunity.requiredSkillNames || opportunity.skills);

  return {
    id: opportunity.id,
    providerId: opportunity.providerId ?? opportunity.provider?.id ?? null,
    title: opportunity.title || '',
    description: opportunity.description || '',
    type,
    providerName,
    provider: providerName,
    location: opportunity.location || '',
    online: Boolean(opportunity.online ?? opportunity.isOnline),
    isOnline: Boolean(opportunity.online ?? opportunity.isOnline),
    majorRequired: opportunity.majorRequired || opportunity.major || '',
    requiredSkills,
    deadline: opportunity.deadline || '',
    applicationUrl: opportunity.applicationUrl || opportunity.applicationLink || '',
    status,
    applicationsCount: opportunity.applicationsCount ?? opportunity.applicationCount ?? opportunity.applications ?? 0,
    applications: opportunity.applicationsCount ?? opportunity.applicationCount ?? opportunity.applications ?? 0,
    createdAt: opportunity.createdAt || null,
    updatedAt: opportunity.updatedAt || null,
  };
}

export function normalizeApplication(application) {
  if (!application) return null;

  const student = application.student || {};
  const opportunity = application.opportunity || {};

  return {
    id: application.id,
    studentId: application.studentId ?? student.id ?? null,
    opportunityId: application.opportunityId ?? opportunity.id ?? null,
    opportunityTitle: application.opportunityTitle || opportunity.title || '',
    opportunityType: application.opportunityType || opportunity.type || '',
    providerName: application.providerName || opportunity.providerName || opportunity.provider?.name || application.provider || '',
    studentName: application.studentName || student.fullName || student.name || student.email || `Student ${application.studentId ?? student.id ?? ''}`.trim(),
    studentEmail: application.studentEmail || student.email || '',
    major: application.major || student.major || '',
    gpa: application.gpa ?? student.gpa ?? '',
    skills: toArray(application.skills || student.skills),
    appliedAt: application.appliedAt || application.createdAt || null,
    createdAt: application.createdAt || application.appliedAt || null,
    status: applicationStatusMap[String(application.status)] || titleCase(application.status),
  };
}

export function toOpportunityRequestPayload(payload = {}) {
  const rawStatus = String(payload.status || '').toUpperCase();
  const status = ['DRAFT', 'PUBLISHED', 'HIDDEN', 'CLOSED'].includes(rawStatus)
    ? rawStatus
    : rawStatus === 'OPEN'
      ? 'PUBLISHED'
      : payload.featured
        ? 'PUBLISHED'
        : 'DRAFT';

  return {
    title: payload.title || '',
    description: payload.description || '',
    type: toOpportunityTypeEnum(payload.type),
    providerName: payload.providerName || payload.provider || '',
    location: payload.location || '',
    online: Boolean(payload.online ?? payload.isOnline ?? payload.format === 'Remote'),
    majorRequired: payload.majorRequired || payload.major || '',
    requiredSkills: toArray(payload.requiredSkills || payload.skills),
    deadline: payload.deadline || null,
    applicationUrl: payload.applicationUrl || '',
    status,
  };
}

export function toStudentProfileRequestPayload(payload = {}) {
  return {
    fullName: payload.fullName || payload.name || '',
    university: payload.university || '',
    major: payload.major || '',
    graduationYear: payload.graduationYear === '' ? null : payload.graduationYear,
    gpa: payload.gpa === '' ? null : payload.gpa,
    skills: toArray(payload.skills),
    bio: payload.bio || '',
  };
}