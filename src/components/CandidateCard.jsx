import { Link } from 'react-router-dom';
import { StatusBadge } from './Badges.jsx';
import StatusAction from './StatusAction.jsx';
import { initials } from '../utils/format.js';

export default function CandidateCard({ candidate: c, onChanged }) {
  return (
    <div className="cand">
      <div className="cand-top">
        <div className={`avatar avatar-${c.status.toLowerCase()}`}>{initials(c.name)}</div>
        <div className="cand-id">
          <Link to={`/candidates/${c.id}`}><b>{c.name}</b></Link>
          <span className="muted small">{c.email}</span>
        </div>
        <StatusBadge status={c.status} />
      </div>
      <div className="cand-role">{c.position}</div>
      {c.skills && <div className="tags">{c.skills.split(',').map((s) => <span key={s} className="tag">{s.trim()}</span>)}</div>}
      <div className="cand-foot">
        <Link className="small" to={`/candidates/${c.id}`}>View timeline →</Link>
        <StatusAction candidate={c} onChanged={onChanged} />
      </div>
    </div>
  );
}
