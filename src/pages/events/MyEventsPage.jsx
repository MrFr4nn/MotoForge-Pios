import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { Badge, Alert, Spinner, EmptyState, Button, ConfirmDialog } from '../../components/ui';
import styles from './MyEventsPage.module.css';

const STATUS_OPTIONS = [
  { value: 'RegistrationOpen', label: 'Otvori prijave' },
  { value: 'RegistrationClosed', label: 'Zatvori prijave' },
  { value: 'Ongoing', label: 'Označi kao u tijeku' },
  { value: 'Finished', label: 'Označi kao završeno' },
];

export default function MyEventsPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);
  const [processing, setProcessing] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const { data } = await eventsApi.getMyEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch { setError('Greška pri učitavanju događaja.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setProcessing(true);
    try {
      await eventsApi.delete(deleteTarget.id);
      setEvents(e => e.filter(x => x.id !== deleteTarget.id));
    } catch { setError('Brisanje nije uspjelo.'); }
    finally { setProcessing(false); setDeleteTarget(null); }
  };

  const handleStatusChange = async (event, newStatus) => {
    try {
      const { data } = await eventsApi.changeStatus(event.id, newStatus);
      setEvents(e => e.map(x => x.id === event.id ? data : x));
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Promjena statusa nije uspjela.');
    }
  };

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Obriši događaj"
        message={deleteTarget ? `Jesi li siguran da želiš obrisati "${deleteTarget.name}"?` : ''}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel="Obriši"
        danger
      />

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Moji događaji</h1>
          <p className={styles.pageSubtitle}>{events.length} kreiranih događaja</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/events/create')}>+ Novi događaj</Button>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

      {loading ? <Spinner size="lg" center /> : events.length === 0 ? (
        <EmptyState icon="◉" title="Nemaš kreiranih događaja" message="Kreiraj svoj prvi motorsport događaj."
          action={<Button variant="primary" onClick={() => navigate('/events/create')}>Kreiraj događaj</Button>} />
      ) : (
        <div className={styles.list}>
          {events.map(event => {
            const date = new Date(event.date);
            const spotsLeft = Math.max(0, event.maxCapacity - event.registrationCount);
            const availableStatuses = STATUS_OPTIONS.filter(s => s.value !== event.status);

            return (
              <div key={event.id} className={styles.eventCard}>
                <div className={styles.eventCardMain}>
                  <div className={styles.eventCardTop}>
                    <span className={styles.eventType}>{event.competitionType}</span>
                    <Badge label={event.status} />
                  </div>
                  <Link to={`/events/${event.id}`} className={styles.eventName}>{event.name}</Link>
                  <div className={styles.eventMeta}>
                    <span>◎ {event.location}</span>
                    <span className={styles.dot}>·</span>
                    <span>{date.toLocaleDateString('hr', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    <span className={styles.dot}>·</span>
                    <span>{event.registrationCount}/{event.maxCapacity} prijava</span>
                  </div>
                </div>

                <div className={styles.eventCardActions}>
                  <select
                    className={styles.statusSelect}
                    value=""
                    onChange={e => { if (e.target.value) handleStatusChange(event, e.target.value); }}
                    aria-label="Promijeni status"
                  >
                    <option value="">Promijeni status...</option>
                    {availableStatuses.map(s => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/events/${event.id}/registrations`)}>
                    Prijave ({event.registrationCount})
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/events/${event.id}/edit`)}>
                    Uredi
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => setDeleteTarget(event)}>
                    Obriši
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
