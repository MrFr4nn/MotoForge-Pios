import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { registrationsApi } from '../../api/index';
import { eventsApi } from '../../api/events.api';
import { Badge, Alert, Spinner, EmptyState, Button } from '../../components/ui';
import styles from './RegistrationsPage.module.css';

const STATUS_OPTIONS = ['Confirmed', 'Rejected', 'Withdrawn'];
const STATUS_HR = { Confirmed: 'Potvrdi', Rejected: 'Odbij', Withdrawn: 'Povuci' };

export default function EventRegistrationsPage() {
  const { id: eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [evRes, regRes] = await Promise.all([
          eventsApi.getById(eventId),
          registrationsApi.getByEvent(eventId),
        ]);
        setEvent(evRes.data);
        setRegistrations(Array.isArray(regRes.data) ? regRes.data : []);
      } catch { setError('Greška pri učitavanju prijava.'); }
      finally { setLoading(false); }
    };
    load();
  }, [eventId]);

  const handleStatusChange = async (regId, status) => {
    setUpdatingId(regId);
    try {
      const { data } = await registrationsApi.updateStatus(regId, status);
      setRegistrations(r => r.map(x => x.id === regId ? data : x));
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Ažuriranje statusa nije uspjelo.');
    } finally { setUpdatingId(null); }
  };

  const counts = {
    Pending: registrations.filter(r => r.status === 'Pending').length,
    Confirmed: registrations.filter(r => r.status === 'Confirmed').length,
    Rejected: registrations.filter(r => r.status === 'Rejected').length,
    Withdrawn: registrations.filter(r => r.status === 'Withdrawn').length,
  };

  return (
    <div className={styles.root}>
      <Link to={`/events/${eventId}`} className={styles.backLink}>← Natrag na događaj</Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Prijave</h1>
          {event && <p className={styles.pageSubtitle}>{event.name}</p>}
        </div>
      </div>

      <div className={styles.countRow}>
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className={styles.countCard}>
            <span className={styles.countNum}>{count}</span>
            <Badge label={status} />
          </div>
        ))}
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

      {loading ? <Spinner size="lg" center /> : registrations.length === 0 ? (
        <EmptyState icon="◎" title="Nema prijava" message="Još nema prijava za ovaj događaj." />
      ) : (
        <div className={styles.list}>
          {registrations.map(reg => (
            <div key={reg.id} className={styles.regCard}>
              <div className={styles.regCardLeft}>
                <div className={styles.regCardTop}>
                  <Badge label={reg.status} />
                  {reg.isWaitingList && <span className={styles.waitingBadge}>Lista čekanja</span>}
                  {reg.startNumber && <span className={styles.startNum}>#{reg.startNumber}</span>}
                </div>
                <div className={styles.regEventName}>{reg.participantName}</div>
                <div className={styles.regMeta}>
                  <span className={styles.regMetaItem}>
                    <span className={styles.regMetaLabel}>Klasa:</span> {reg.competitionClassName}
                  </span>
                  <span className={styles.regMetaDot}>·</span>
                  <span className={styles.regMetaItem}>
                    <span className={styles.regMetaLabel}>Vozilo:</span> {reg.vehicleDescription}
                  </span>
                </div>
              </div>
              <div className={styles.regCardRight}>
                {reg.status === 'Pending' && (
                  <div className={styles.statusActions}>
                    <Button size="sm" variant="primary"
                      loading={updatingId === reg.id}
                      onClick={() => handleStatusChange(reg.id, 'Confirmed')}>
                      Potvrdi
                    </Button>
                    <Button size="sm" variant="danger"
                      loading={updatingId === reg.id}
                      onClick={() => handleStatusChange(reg.id, 'Rejected')}>
                      Odbij
                    </Button>
                  </div>
                )}
                {reg.status === 'Confirmed' && (
                  <Button size="sm" variant="danger"
                    loading={updatingId === reg.id}
                    onClick={() => handleStatusChange(reg.id, 'Withdrawn')}>
                    Povuci
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
