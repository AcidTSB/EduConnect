import { Badge } from '../common/Badge.jsx';

const toneMap = {
  Open: 'emerald',
  Draft: 'slate',
  Closed: 'rose',
  'Pending Review': 'amber',
  Pending: 'amber',
  Reviewed: 'cyan',
  Accepted: 'emerald',
  Rejected: 'rose',
};

export function OpportunityStatusBadge({ status }) {
  return <Badge tone={toneMap[status] ?? 'primary'}>{status}</Badge>;
}
