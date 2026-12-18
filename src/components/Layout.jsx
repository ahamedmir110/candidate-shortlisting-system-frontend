import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import { RoleBadge } from './Badges.jsx';
import { initials } from '../utils/format.js';

export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand"><i className="logo">✦</i>Short<span>list</span></Link>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/candidates">Candidates</NavLink>
        </nav>
        <div className="who">
          <div className="avatar">{initials(user.name)}</div>
          <div className="who-text"><b>{user.name}</b><RoleBadge role={user.role} /></div>
          <button className="btn btn-ghost btn-small" onClick={logout}>Log out</button>
        </div>
      </header>
      <main className="content"><Outlet /></main>
    </div>
  );
}
