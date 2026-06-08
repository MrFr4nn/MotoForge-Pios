import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { useAuth } from '../../context/AuthContext';
import { Spinner, Alert, EmptyState, Button } from '../../components/ui';
import styles from './PublicResultsPage.module.css';
import api from '../../api/axiosInstance';

const FINISH_LABELS = { Finished: 'Zavrsio', DNS: 'DNS', DNF: 'DNF', DSQ: 'DSQ' };
const FINISH_COLORS = {
  Finished: styles.statusFinished,
  DNS: styles.statusDNS,
  DNF: styles.statusDNF,
  DSQ: styles.statusDSQ,
};

export default function PublicResultsPage() {
  const { id: eventId } = useParams();
  const { isOrganizer, isAdmin } = useAuth();
  const [event, setEvent] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeClass, setActiveClass] = useState('all');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const evRes = await eventsApi.getById(eventId);
        setEvent(evRes.data);
        try {
          const resRes = await api.get(`/api/events/${eventId}/results`);
          setResults(Array.isArray(resRes.data) ? resRes.data : []);
        } catch {}
      } catch {
        setError('Dogadjaj nije pronadjen.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [eventId]);

  if (loading) return <Spinner size="lg" center />;
  if (error) return <Alert type="error">{error}</Alert>;

  const published = results.filter(r => r.isPublished);
  const classes = ['all', ...new Set(published.map(r => r.competitionClassName).filter(Boolean))];
  const filtered = activeClass === 'all' ? published : published.filter(r => r.competitionClassName === activeClass);
  const sorted = [...filtered].sort((a, b) => (a.overallPosition || 999) - (b.overallPosition || 999));

  return (
    <div className={styles.root}>
      <Link to={`/events/${eventId}`} className={styles.backLink}>
        Natrag na dogadjaj
      </Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Rezultati</h1>
          {event && <p className={styles.pageSubtitle}>{event.name} &middot; {event.location}</p>}
        </div>
        {(isOrganizer || isAdmin) && (
          <Link to={`/events/${eventId}/results/manage`}>
            <Button variant="secondary" size="sm">Unos rezultata</Button>
          </Link>
        )}
      </div>

      {published.length === 0 ? (
        <EmptyState
          icon="◎"
          title="Rezultati jos nisu objavljeni"
          message="Organizator ce objaviti rezultate nakon natjecanja."
        />
      ) : (
        <>
          {classes.length > 2 && (
            <div className={styles.classFilter}>
              {classes.map(cls => (
                <button
                  key={cls}
                  className={`${styles.classBtn} ${activeClass === cls ? styles.classBtnActive : ''}`}
                  onClick={() => setActiveClass(cls)}
                >
                  {cls === 'all' ? 'Sve klase' : cls}
                </button>
              ))}
            </div>
          )}

          <div className={styles.table}>
            <div className={styles.tableHeader}>
              <span>#</span>
              <span>Vozac</span>
              <span>Vozilo</span>
              <span>Klasa</span>
              <span>Vrijeme</span>
              <span>Bodovi</span>
              <span>Status</span>
            </div>
            {sorted.map((result, idx) => (
              <div key={result.id} className={`${styles.tableRow} ${idx === 0 ? styles.first : idx === 1 ? styles.second : idx === 2 ? styles.third : ''}`}>
                <span className={styles.position}>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : result.overallPosition || idx + 1}
                </span>
                <span className={styles.driverName}>{result.participantName}</span>
                <span className={styles.vehicle}>{result.vehicleDescription}</span>
                <span className={styles.classname}>{result.competitionClassName}</span>
                <span className={styles.time}>{result.time || '—'}</span>
                <span className={styles.points}>{result.points ?? '—'}</span>
                <span className={`${styles.finishStatus} ${FINISH_COLORS[result.finishStatus] || ''}`}>
                  {FINISH_LABELS[result.finishStatus] || result.finishStatus}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
