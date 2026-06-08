import { useState, useEffect } from 'react';
import { vehiclesApi } from '../../api/index';
import { Button, Alert, Spinner, EmptyState, ConfirmDialog } from '../../components/ui';
import styles from './VehiclesPage.module.css';

const VEHICLE_TYPES = [
  { value: 0, label: 'Naked' }, { value: 1, label: 'Sport' },
  { value: 2, label: 'Touring' }, { value: 3, label: 'Enduro' },
  { value: 4, label: 'Supermoto' }, { value: 5, label: 'Scooter' },
  { value: 6, label: 'Cruiser' }, { value: 7, label: 'Custom' },
];

const CURRENT_YEAR = new Date().getFullYear();

function VehicleCard({ vehicle, onDelete }) {
  const typeLabel = VEHICLE_TYPES.find(t => t.value === vehicle.type)?.label || vehicle.type;
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.cardType}>{typeLabel}</span>
        <button className={styles.deleteBtn} onClick={() => onDelete(vehicle)} aria-label="Obriši vozilo">✕</button>
      </div>
      <h3 className={styles.cardTitle}>{vehicle.make} {vehicle.model}</h3>
      <div className={styles.cardStats}>
        <div className={styles.cardStat}>
          <span className={styles.cardStatNum}>{vehicle.year}</span>
          <span className={styles.cardStatLabel}>Godište</span>
        </div>
        <div className={styles.cardStat}>
          <span className={styles.cardStatNum}>{vehicle.engineDisplacement}</span>
          <span className={styles.cardStatLabel}>cc</span>
        </div>
      </div>
    </div>
  );
}

function AddVehicleForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ make: '', model: '', year: CURRENT_YEAR, engineDisplacement: '', type: 0 });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: ['year','engineDisplacement','type'].includes(name) ? Number(value) : value }));
    setError('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.make.trim()) { setError('Unesite marku vozila.'); return; }
    if (!form.model.trim()) { setError('Unesite model vozila.'); return; }
    if (!form.engineDisplacement || form.engineDisplacement < 50) { setError('Unesite kubaturu (min. 50cc).'); return; }
    setLoading(true);
    try {
      await vehiclesApi.create(form);
      onSave();
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Greška pri dodavanju vozila.');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.formCard}>
      <h3 className={styles.formTitle}>Novo vozilo</h3>
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.formGrid}>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="make">Marka</label>
            <input className={styles.input} id="make" name="make" placeholder="Honda" value={form.make} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="model">Model</label>
            <input className={styles.input} id="model" name="model" placeholder="CB650R" value={form.model} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="year">Godište</label>
            <input className={styles.input} id="year" name="year" type="number" min="1900" max={CURRENT_YEAR + 1} value={form.year} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="engineDisplacement">Kubatura (cc)</label>
            <input className={styles.input} id="engineDisplacement" name="engineDisplacement" type="number" min="50" placeholder="650" value={form.engineDisplacement || ''} onChange={handleChange} />
          </div>
          <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
            <label className={styles.label} htmlFor="type">Vrsta vozila</label>
            <select className={styles.input} id="type" name="type" value={form.type} onChange={handleChange}>
              {VEHICLE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
        </div>
        <div className={styles.formActions}>
          <Button type="button" variant="ghost" onClick={onCancel}>Odustani</Button>
          <Button type="submit" variant="primary" loading={loading}>Dodaj vozilo</Button>
        </div>
      </form>
    </div>
  );
}

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const { data } = await vehiclesApi.getMy();
      setVehicles(Array.isArray(data) ? data : []);
    } catch { setError('Greška pri učitavanju vozila.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchVehicles(); }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await vehiclesApi.delete(deleteTarget.id);
      setVehicles(v => v.filter(x => x.id !== deleteTarget.id));
    } catch { setError('Brisanje nije uspjelo.'); }
    finally { setDeleteTarget(null); }
  };

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Obriši vozilo"
        message={deleteTarget ? `Jesi li siguran da želiš obrisati ${deleteTarget.make} ${deleteTarget.model}?` : ''}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel="Obriši"
        danger
      />
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Moja vozila</h1>
          <p className={styles.pageSubtitle}>{vehicles.length} registriranih vozila</p>
        </div>
        {!showForm && <Button variant="primary" onClick={() => setShowForm(true)}>+ Dodaj vozilo</Button>}
      </div>
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {showForm && <AddVehicleForm onSave={() => { setShowForm(false); fetchVehicles(); }} onCancel={() => setShowForm(false)} />}
      {loading ? <Spinner size="lg" center /> : vehicles.length === 0 && !showForm ? (
        <EmptyState icon="◆" title="Nemaš registriranih vozila" message="Dodaj vozilo kako bi se mogao prijaviti na natjecanja."
          action={<Button variant="primary" onClick={() => setShowForm(true)}>Dodaj prvo vozilo</Button>} />
      ) : (
        <div className={styles.grid}>
          {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} onDelete={setDeleteTarget} />)}
        </div>
      )}
    </div>
  );
}
