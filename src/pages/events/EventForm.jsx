import { useState } from 'react';
import { Button, Alert } from '../../components/ui';
import styles from './EventForm.module.css';

const VEHICLE_TYPES = [
  { value: 0, label: 'Naked' }, { value: 1, label: 'Sport' },
  { value: 2, label: 'Touring' }, { value: 3, label: 'Enduro' },
  { value: 4, label: 'Supermoto' }, { value: 5, label: 'Scooter' },
  { value: 6, label: 'Cruiser' }, { value: 7, label: 'Custom' },
];

const toDatetimeLocal = (iso) => {
  if (!iso) return '';
  return new Date(iso).toISOString().slice(0, 16);
};

export default function EventForm({ initialData, onSubmit, submitLabel = 'Spremi', loading = false, error = '' }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    competitionType: initialData?.competitionType || '',
    location: initialData?.location || '',
    date: toDatetimeLocal(initialData?.date),
    maxCapacity: initialData?.maxCapacity || 50,
    registrationStart: toDatetimeLocal(initialData?.registrationStart),
    registrationEnd: toDatetimeLocal(initialData?.registrationEnd),
    eligibleVehicleTypes: initialData?.eligibleVehicleTypes || [],
  });
  const [formError, setFormError] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: name === 'maxCapacity' ? Number(value) : value }));
    setFormError('');
  };

  const handleVehicleTypeToggle = (typeValue) => {
    setForm(p => ({
      ...p,
      eligibleVehicleTypes: p.eligibleVehicleTypes.includes(typeValue)
        ? p.eligibleVehicleTypes.filter(t => t !== typeValue)
        : [...p.eligibleVehicleTypes, typeValue],
    }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Unesite naziv događaja.';
    if (!form.competitionType.trim()) return 'Unesite vrstu natjecanja.';
    if (!form.location.trim()) return 'Unesite lokaciju.';
    if (!form.date) return 'Odaberite datum natjecanja.';
    if (!form.registrationStart) return 'Odaberite početak prijava.';
    if (!form.registrationEnd) return 'Odaberite kraj prijava.';
    if (form.maxCapacity < 1) return 'Kapacitet mora biti najmanje 1.';
    if (new Date(form.registrationEnd) <= new Date(form.registrationStart))
      return 'Kraj prijava mora biti nakon početka prijava.';
    return null;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const err = validate();
    if (err) { setFormError(err); return; }
    onSubmit({
      ...form,
      date: new Date(form.date).toISOString(),
      registrationStart: new Date(form.registrationStart).toISOString(),
      registrationEnd: new Date(form.registrationEnd).toISOString(),
    });
  };

  const displayError = formError || error;

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {displayError && <Alert type="error" onClose={() => setFormError('')}>{displayError}</Alert>}

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Osnovni podaci</h3>
        <div className={styles.grid}>
          <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
            <label className={styles.label} htmlFor="name">Naziv događaja</label>
            <input className={styles.input} id="name" name="name" placeholder="MotoForge Championship 2026" value={form.name} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="competitionType">Vrsta natjecanja</label>
            <input className={styles.input} id="competitionType" name="competitionType" placeholder="Rally, Circuit, Enduro..." value={form.competitionType} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="location">Lokacija</label>
            <input className={styles.input} id="location" name="location" placeholder="Grobnik, Rijeka" value={form.location} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="date">Datum natjecanja</label>
            <input className={styles.input} id="date" name="date" type="datetime-local" value={form.date} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="maxCapacity">Max kapacitet</label>
            <input className={styles.input} id="maxCapacity" name="maxCapacity" type="number" min="1" max="9999" value={form.maxCapacity} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Period prijava</h3>
        <div className={styles.grid}>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="registrationStart">Početak prijava</label>
            <input className={styles.input} id="registrationStart" name="registrationStart" type="datetime-local" value={form.registrationStart} onChange={handleChange} />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="registrationEnd">Kraj prijava</label>
            <input className={styles.input} id="registrationEnd" name="registrationEnd" type="datetime-local" value={form.registrationEnd} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Dopuštene vrste vozila</h3>
        <p className={styles.sectionHint}>Ostavi prazno za sva vozila.</p>
        <div className={styles.vehicleTypeGrid}>
          {VEHICLE_TYPES.map(t => {
            const active = form.eligibleVehicleTypes.includes(t.value);
            return (
              <button
                key={t.value}
                type="button"
                className={`${styles.typeBtn} ${active ? styles.typeBtnActive : ''}`}
                onClick={() => handleVehicleTypeToggle(t.value)}
                aria-pressed={active}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.formActions}>
        <Button type="submit" variant="primary" size="lg" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
