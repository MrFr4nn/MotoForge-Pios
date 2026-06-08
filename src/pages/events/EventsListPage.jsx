import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { useAuth } from '../../context/AuthContext';
import { Spinner, Alert, Badge, EmptyState, Button } from '../../components/ui';
import styles from './EventsListPage.module.css';

const COMPETITION_TYPES = [
  'Sve kategorije', 'Rally', 'Circuit', 'Enduro', 'Supermoto',
  'Drag', 'Gymkhana', 'Hill Climb',
];

const STATUS_LABELS = {
  Draft: 'Nacrt',
  RegistrationOpen: 'Prijave otvorene',
  RegistrationClosed: 'Prijave zatvorene',
  Ongoing: 'U tijeku',
  Finished: 'Završeno',
};

function EventCard({ event }) {
  const date = new Date(event.date);
  const regEnd = new Date(event.registrationEnd);
  const now = new Date();
  const daysLeft = Math.ceil((regEnd - now) / (1000 * 60 * 60 * 24));
  const spotsLeft = event.maxCapacity - event.registrationCount;

  return (
    <Link to={`/events/${event.id}`} className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardMeta}>
          <span className={styles.cardType}>{event.competitionType}</span>
          <Badge label={event.status} />
        </div>
        <div className={styles.cardDate}>
          <span className={styles.cardDay}>{date.getDate()}</span>
          <span className={styles.cardMonth}>
            {date.toLocaleString('hr', { month: 'short' }).toUpperCase()}
          </span>
        </div>
      </div>

      <h3 className={styles.cardTitle}>{event.name}</h3>

      <div className={styles.cardLocation}>
        <span aria-hidden="true">◎</span>
        {event.location}
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.cardStats}>
          <div className={styles.cardStat}>
            <span className={styles.cardStatNum}>{event.registrationCount}</span>
            <span className={styles.cardStatLabel}>Prijavljeno</span>
          </div>
          <div className={styles.cardStat}>
            <span className={styles.cardStatNum}>{Math.max(0, spotsLeft)}</span>
            <span className={styles.cardStatLabel}>Slobodnih mjesta</span>
          </div>
        </div>

        {event.status === 'RegistrationOpen' && daysLeft > 0 && (
          <div className={styles.cardDeadline}>
            <span className={styles.deadlineNum}>{daysLeft}</span>
            <span className={styles.deadlineLabel}>
              {daysLeft === 1 ? 'dan' : 'dana'} za prijavu
            </span>
          </div>
        )}
      </div>

      <div className={styles.cardOrganizer}>
        Org: {event.organizerName}
      </div>
    </Link>
  );
}

export default function EventsListPage() {
  const { isOrganizer } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ competitionType: '', location: '' });
  const [search, setSearch] = useState('');

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.competitionType) params.competitionType = filters.competitionType;
      if (filters.location) params.location = filters.location;
      const { data } = await eventsApi.getAll(params);
      setEvents(Array.isArray(data) ? data : []);
    } catch {
      setError('Greška pri učitavanju događaja. Provjeri je li backend pokrenut.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const filteredEvents = events.filter(e =>
    !search || e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.root}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Događaji</h1>
          <p className={styles.pageSubtitle}>
            {loading ? '...' : `${filteredEvents.length} dostupnih natjecanja`}
          </p>
        </div>
        {isOrganizer && (
          <Button
            variant="primary"
            onClick={() => navigate('/events/create')}
          >
            + Novi događaj
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Pretraži događaje..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Pretraži događaje"
        />

        <select
          className={styles.filterSelect}
          value={filters.competitionType}
          onChange={e => setFilters(p => ({ ...p, competitionType: e.target.value === 'Sve kategorije' ? '' : e.target.value }))}
          aria-label="Kategorija natjecanja"
        >
          {COMPETITION_TYPES.map(t => (
            <option key={t} value={t === 'Sve kategorije' ? '' : t}>{t}</option>
          ))}
        </select>

        <input
          className={styles.filterInput}
          type="text"
          placeholder="Lokacija..."
          value={filters.location}
          onChange={e => setFilters(p => ({ ...p, location: e.target.value }))}
          aria-label="Filtriraj po lokaciji"
        />

        {(filters.competitionType || filters.location || search) && (
          <button
            className={styles.clearBtn}
            onClick={() => { setFilters({ competitionType: '', location: '' }); setSearch(''); }}
          >
            Očisti filtere
          </button>
        )}
      </div>

      {/* Error */}
      {error && <Alert type="error">{error}</Alert>}

      {/* Content */}
      {loading ? (
        <Spinner size="lg" center />
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          icon="◈"
          title="Nema događaja"
          message={search || filters.competitionType || filters.location
            ? 'Nema rezultata za odabrane filtere.'
            : 'Trenutno nema dostupnih događaja.'}
          action={isOrganizer && (
            <Button variant="primary" onClick={() => navigate('/events/create')}>
              Kreiraj prvi događaj
            </Button>
          )}
        />
      ) : (
        <div className={styles.grid}>
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
