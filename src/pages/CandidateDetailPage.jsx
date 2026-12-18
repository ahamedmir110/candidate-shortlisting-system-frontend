import { Link, useParams } from 'react-router-dom';
import { candidates } from '../api/endpoints.js';
import useApi from '../hooks/useApi.js';
import Spinner from '../components/Spinner.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { StatusBadge } from '../components/Badges.jsx';
import StatusAction from '../components/StatusAction.jsx';
import { formatDateTime, initials } from '../utils/format.js';

export default function CandidateDetailPage() {
  const { id } = useParams();
  const { data: c, error, loading, reload } = useApi(() => candidates.get(id), [id]);
  if (loading && !c) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} backTo="/candidates" backLabel="Back to candidates" />;

  return (
    <>
      <Link to="/candidates" className="small">← All candidates</Link>
      <div className="card profile">
        <div className={`avatar avatar-lg avatar-${c.status.toLowerCase()}`}>{initials(c.name)}</div>
        <div className="profile-main">
          <h1>{c.name} <StatusBadge status={c.status} /></h1>
          <p className="muted">{c.position}</p>
          <p className="small">✉ {c.email}{c.phone && <> · ☎ {c.phone}</>}</p>
          {c.skills && <div className="tags">{c.skills.split(',').map((s) => <span key={s} className="tag">{s.trim()}</span>)}</div>}
        </div>
        <StatusAction candidate={c} onChanged={reload} />
      </div>
      <div className="card">
        <h3>Status history</h3>
        <ol className="timeline">
          {[...c.history].reverse().map((h, i) => (
            <li key={i}>
              <StatusBadge status={h.status} />
              <span className="small muted">by {h.changedBy} · {formatDateTime(h.changedAt)}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
