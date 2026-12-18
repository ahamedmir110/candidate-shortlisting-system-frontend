import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import { auth } from '../api/endpoints.js';
import { useToast } from '../components/Toast.jsx';
import Field from '../components/Field.jsx';

function Shell({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <aside className="auth-hero">
        <div className="brand brand-lg"><i className="logo">✦</i>Short<span>list</span></div>
        <h1>Hire faster.<br />Decide with clarity.</h1>
        <p>One clear pipeline from application to decision, with every move tracked.</p>
        <div className="flow"><b>Applied</b><i>→</i><b>Shortlisted</b><i>→</i><b>Rejected</b></div>
      </aside>
      <section className="auth-form">
        <div className="auth-card">
          <h2>{title}</h2><p className="muted">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}

function useForm(initial, action) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const bind = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) });
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(null); setErrors({});
    try { await action(form); } catch (err) { setError(err.message); setErrors(err.fieldErrors()); } finally { setBusy(false); }
  }
  return { bind, submit, error, errors, busy };
}

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const f = useForm({ email: location.state?.email || '', password: '' }, async (v) => {
    await login(v.email.trim(), v.password);
    navigate(location.state?.from || '/', { replace: true });
  });
  if (user) return <Navigate to="/" replace />;
  return (
    <Shell title="Welcome back" subtitle="Log in as a Recruiter or HR">
      <form onSubmit={f.submit} noValidate>
        {f.error && <div className="alert alert-error">{f.error}</div>}
        <Field label="Email" error={f.errors.email}><input type="email" autoFocus autoComplete="username" {...f.bind('email')} /></Field>
        <Field label="Password" error={f.errors.password}><input type="password" autoComplete="current-password" {...f.bind('password')} /></Field>
        <button className="btn btn-primary btn-block" disabled={f.busy}>{f.busy ? 'Signing in…' : 'Log in'}</button>
      </form>
      <p className="muted small">New recruiter? <Link to="/register">Create an account</Link></p>
    </Shell>
  );
}

export function RegisterPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const f = useForm({ name: '', email: '', password: '' }, async (v) => {
    await auth.register({ ...v, email: v.email.trim() });
    toast.show('Account created. Please log in.');
    navigate('/login', { state: { email: v.email.trim() } });
  });
  if (user) return <Navigate to="/" replace />;
  return (
    <Shell title="Create recruiter account" subtitle="HR accounts are created by the administrator">
      <form onSubmit={f.submit} noValidate>
        {f.error && <div className="alert alert-error">{f.error}</div>}
        <Field label="Full name" error={f.errors.name}><input autoFocus {...f.bind('name')} /></Field>
        <Field label="Email" error={f.errors.email}><input type="email" {...f.bind('email')} /></Field>
        <Field label="Password" error={f.errors.password} hint="At least 8 characters"><input type="password" autoComplete="new-password" {...f.bind('password')} /></Field>
        <button className="btn btn-primary btn-block" disabled={f.busy}>{f.busy ? 'Creating…' : 'Register'}</button>
      </form>
      <p className="muted small">Already registered? <Link to="/login">Log in</Link></p>
    </Shell>
  );
}
