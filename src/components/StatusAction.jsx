import { useState } from 'react';
import { candidates } from '../api/endpoints.js';
import { useToast } from './Toast.jsx';
import { useAuth } from '../auth/AuthContext.jsx';
import { NEXT } from '../utils/format.js';

/** Shows the single allowed next step (RECRUITER only). The server re-checks every move. */
export default function StatusAction({ candidate, onChanged }) {
  const { hasRole } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const next = NEXT[candidate.status];

  if (!hasRole('RECRUITER')) return null;
  if (!next) return <span className="muted small">🔒 Final</span>;

  async function move() {
    setBusy(true);
    try {
      const res = await candidates.setStatus(candidate.id, next.status);
      toast.show(`${candidate.name} is now ${next.status.toLowerCase()}`);
      onChanged(res.data);
    } catch (err) {
      toast.show(err.message, 'error');
      onChanged(); // reload: someone else may have changed it
    } finally {
      setBusy(false);
    }
  }
  return <button className={`btn btn-${next.tone} btn-small`} disabled={busy} onClick={move}>{busy ? '…' : next.label}</button>;
}
