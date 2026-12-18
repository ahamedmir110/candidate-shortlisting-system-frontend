import { Link } from 'react-router-dom';
import { candidates } from '../api/endpoints.js';
import { useAuth } from '../auth/AuthContext.jsx';
import useApi from '../hooks/useApi.js';
import Spinner from '../components/Spinner.jsx';
import ErrorState from '../components/ErrorState.jsx';
import CandidateCard from '../components/CandidateCard.jsx';
import { STATUSES, titleCase } from '../utils/format.js';

const ICON = { APPLIED: '📥', SHORTLISTED: '⭐', REJECTED: '🚫' };

export default function DashboardPage() {
  const { user, hasRole } = useAuth();
  const { data, error, loading, reload } = useApi(() => candidates.list(), []);
  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const count = (s) => data.filter((c) => c.status === s).length;
  const total = data.length;
  return (
    <>
      <div className="hero">
        <div>
          <h1>Hello, {user.name.split(' ')[0]} 👋</h1>
          <p>{hasRole('HR') ? 'You are overseeing the shortlisting process.' : 'Review applications and move candidates along the pipeline.'}</p>
        </div>
        <Link className="btn btn-light" to="/candidates">Open candidates</Link>
      </div>

      <div className="tiles">
        <div className="tile"><span className="tile-icon">👥</span><b>{total}</b><span>Total candidates</span></div>
        {STATUSES.map((s) => (
          <div key={s} className={`tile tile-${s.toLowerCase()}`}>
            <span className="tile-icon">{ICON[s]}</span><b>{count(s)}</b><span>{titleCase(s)}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Pipeline</h3>
        <div className="bar">
          {STATUSES.map((s) => count(s) > 0 && <div key={s} className={`seg seg-${s.toLowerCase()}`} style={{ flex: count(s) }} title={`${titleCase(s)}: ${count(s)}`}>{count(s)}</div>)}
          {total === 0 && <div className="seg seg-empty">No candidates yet</div>}
        </div>
      </div>

      <h3 className="section">Recently added</h3>
      <div className="cards">{data.slice(0, 3).map((c) => <CandidateCard key={c.id} candidate={c} onChanged={reload} />)}</div>
    </>
  );
}
