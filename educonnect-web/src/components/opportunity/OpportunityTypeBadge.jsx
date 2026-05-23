import { Badge } from '../common/Badge.jsx';

const toneMap = {
  Scholarship: 'primary',
  Course: 'cyan',
  'Exchange Program': 'emerald',
  'Research Internship': 'amber',
  Competition: 'rose',
  Grant: 'slate',
};

export function OpportunityTypeBadge({ type }) {
  return <Badge tone={toneMap[type] ?? 'primary'}>{type}</Badge>;
}
