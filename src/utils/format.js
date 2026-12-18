export const STATUSES = ['APPLIED', 'SHORTLISTED', 'REJECTED'];

/** The only moves the backend allows: APPLIED -> SHORTLISTED -> REJECTED. */
export const NEXT = {
  APPLIED: { status: 'SHORTLISTED', label: 'Shortlist', tone: 'success' },
  SHORTLISTED: { status: 'REJECTED', label: 'Reject', tone: 'danger' },
};

export const titleCase = (v) => (v ? v.charAt(0) + v.slice(1).toLowerCase() : '');
export const initials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
export const formatDateTime = (iso) => (iso ? new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—');
