import { useState } from 'react';
import { competitionsApi } from '../../api/index';
import { Button, Alert } from '../../components/ui';
import styles from './CompetitionClassManager.module.css';

export default function CompetitionClassManager({ eventId, competitions, onUpdate }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError('Unesite naziv klase.'); return; }
    setLoading(true);
    setError('');
    try {
      await competitionsApi.create(eventId, form);
      setForm({ name: '', description: '' });
      setShowForm(false);
      onUpdate();
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Greška pri dodavanju klase.');
    } finally { setLoading(false); }
  };

  const handleDelete = async (compId) => {
    setDeletingId(compId);
    try {
      await competitionsApi.delete(eventId, compId);
      onUpdate();
    } catch {
      setError('Brisanje klase nije uspjelo.');
    } finally { setDeletingId(null); }
  };

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h2 className={styles.title}>Klase natjecanja</h2>
        {!showForm && (
          <Button size="sm" variant="secondary" onClick={() => setShowForm(true)}>
            + Dodaj klasu
          </Button>
        )}
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

      {showForm && (
        <form onSubmit={handleAdd} className={styles.form}>
          <div className={styles.formFields}>
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="className">Naziv klase</label>
              <input
                className={styles.input}
                id="className"
                placeholder="npr. Open, Pro, Amateur..."
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                autoFocus
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="classDesc">Opis (opcionalno)</label>
              <input
                className={styles.input}
                id="classDesc"
                placeholder="Kratki opis klase..."
                value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              />
            </div>
          </div>
          <div className={styles.formActions}>
            <Button type="button" variant="ghost" onClick={() => { setShowForm(false); setForm({ name: '', description: '' }); }}>
              Odustani
            </Button>
            <Button type="submit" variant="primary" loading={loading}>
              Dodaj klasu
            </Button>
          </div>
        </form>
      )}

      {competitions.length === 0 && !showForm ? (
        <div className={styles.empty}>
          Nema dodanih klasa natjecanja.
        </div>
      ) : (
        <div className={styles.list}>
          {competitions.map(comp => (
            <div key={comp.id} className={styles.classItem}>
              <div className={styles.classInfo}>
                <span className={styles.className}>{comp.name}</span>
                {comp.description && (
                  <span className={styles.classDesc}>{comp.description}</span>
                )}
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => handleDelete(comp.id)}
                disabled={deletingId === comp.id}
                aria-label={`Obriši klasu ${comp.name}`}
              >
                {deletingId === comp.id ? '...' : '✕'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
