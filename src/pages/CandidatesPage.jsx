import { useState } from 'react';
import { candidates } from '../api/endpoints.js';
import { useAuth } from '../auth/AuthContext.jsx';
import useApi from '../hooks/useApi.js';
import Spinner from '../components/Spinner.jsx';
import ErrorState from '../components/ErrorState.jsx';
import CandidateCard from '../components/CandidateCard.jsx';
import AddCandidateModal from '../components/AddCandidateModal.jsx';
import { STATUSES, titleCase } from '../utils/format.js';

export default function CandidatesPage() {
  const { hasRole } = useAuth();
  const { data, error, loading, reload } = useApi(() => candidates.list(), []);
  const [tab, setTab] = useState('ALL');
  const [q, setQ] = useState('');
  const [adding, setAdding] = useState(false);

  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const text = q.trim().toLowerCase();
  const shown = data.filter((c) => (tab === 'ALL' || c.status === tab)
    && (!text || [c.name, c.email, c.position, c.skills].some((v) => v?.toLowerCase().includes(text))));

  return (
    <>
      <div className="page-head">
        <div><h1>Candidates</h1><p className="muted">{data.length} in the pipeline</p></div>
        {hasRole('RECRUITER') && <button className="btn btn-primary" onClick={() => setAdding(true)}>＋ Add candidate</button>}
      </div>
      <div className="toolbar">
        <div className="tabs">
          {['ALL', ...STATUSES].map((s) => (
            <button key={s} className={tab === s ? 'on' : ''} onClick={() => setTab(s)}>
              {s === 'ALL' ? 'All' : titleCase(s)} <em>{s === 'ALL' ? data.length : data.filter((c) => c.status === s).length}</em>
            </button>
          ))}
        </div>
        <input className="search" placeholder="Search name, email, skill…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {shown.length === 0
        ? <div className="card empty"><h2>No candidates found</h2><p className="muted">Try another filter{hasRole('RECRUITER') ? ' or add a candidate' : ''}.</p></div>
        : <div className="cards">{shown.map((c) => <CandidateCard key={c.id} candidate={c} onChanged={reload} />)}</div>}
      {adding && <AddCandidateModal onClose={() => setAdding(false)} onCreated={() => { setAdding(false); reload(); }} />}
    </>
  );
}
