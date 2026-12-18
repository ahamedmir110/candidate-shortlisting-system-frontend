import { titleCase } from '../utils/format.js';

export const StatusBadge = ({ status }) => <span className={`badge status-${status?.toLowerCase()}`}>{titleCase(status)}</span>;
export const RoleBadge = ({ role }) => <span className={`role-chip role-${role?.toLowerCase()}`}>{titleCase(role)}</span>;
