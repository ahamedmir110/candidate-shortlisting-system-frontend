import { useState } from 'react';
import { candidates } from '../api/endpoints.js';
import Modal from './Modal.jsx';
import Field from './Field.jsx';
import { useToast } from './Toast.jsx';

const EMPTY = { name: '', email: '', phone: '', position: '', skills: '' };

export default function AddCandidateModal({ onClose, onCreated }) {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(null); setErrors({});
    try {
      await candidates.create(form);
      toast.show('Candidate added');
      onCreated();
    } catch (err) {
      setError(err.message); setErrors(err.fieldErrors());
    } finally { setBusy(false); }
  }

  return (
    <Modal title="Add candidate" onClose={onClose} footer={
      <>
        <button className="btn btn-ghost" type="button" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" form="add-form" disabled={busy}>{busy ? 'Saving…' : 'Add candidate'}</button>
      </>}>
      <form id="add-form" onSubmit={submit} noValidate>
        {error && <div className="alert alert-error">{error}</div>}
        <Field label="Full name" error={errors.name}><input autoFocus value={form.name} onChange={set('name')} /></Field>
        <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={set('email')} /></Field>
        <div className="row2">
          <Field label="Phone"><input value={form.phone} onChange={set('phone')} /></Field>
          <Field label="Position" error={errors.position}><input value={form.position} onChange={set('position')} /></Field>
        </div>
        <Field label="Skills" hint="Comma separated, e.g. Java, Spring, React"><input value={form.skills} onChange={set('skills')} /></Field>
      </form>
    </Modal>
  );
}
