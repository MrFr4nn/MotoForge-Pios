import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { eventsApi } from '../api/events.api';
import { useAuth } from '../context/AuthContext';
import styles from './HomePage.module.css';

const FEATURES = [
  { icon: '◈', title: 'Pregledaj dogadjaje', desc: 'Sva amaterska motorsport natjecanja na jednom mjestu.' },
  { icon: '◆', title: 'Upravljaj vozilima', desc: 'Registriraj vozila i prijavljuj ih na odgovarajuca natjecanja.' },
  { icon: '◉', title: 'Organiziraj natjecanja', desc: 'Kreiraj dogadjaje, upravljaj prijavama i objavljuj rezultate.' },
  { icon: '◎', title: 'Prati uzivo', desc: 'Live timer i rezultati dostupni svim korisnicima.' },
];

const STATUS_LABELS = {
  RegistrationOpen: 'Prijave otvorene',
  RegistrationClosed: 'Prijave zatvorene',
  Ongoing: 'U tijeku',
  Finished: 'Zavrseno',
  Draft: 'Nacrt',
};

function EventCard({ event }) {
  const date = new Date(event.date);
  const spotsLeft = Math.max(0, event.maxCapacity - event.registrationCount);
  return (
    <Link to={`/events/${event.id}`} className={styles.eventCard}>
      <div className={styles.eventCardHeader}>
        <span className={styles.eventType}>{event.competitionType}</span>
        <div className={styles.eventDate}>
          <span className={styles.eventDay}>{date.getDate()}</span>
          <span className={styles.eventMonth}>
            {date.toLocaleString('hr', { month: 'short' }).toUpperCase()}
          </span>
        </div>
      </div>
      <h3 className={styles.eventName}>{event.name}</h3>
      <div className={styles.eventLocation}>&#9678; {event.location}</div>
      <div className={styles.eventFooter}>
        <span className={styles.eventSpots}>{spotsLeft} mjesta</span>
        <span className={styles.eventArrow}>&#8594;</span>
      </div>
    </Link>
  );
}

function FeaturedCard({ event }) {
  if (!event) return null;
  const date = new Date(event.date);
  const spotsLeft = Math.max(0, event.maxCapacity - event.registrationCount);
  const fillPct = Math.min(100, Math.round((event.registrationCount / event.maxCapacity) * 100));
  const statusLabel = STATUS_LABELS[event.status] || event.status;

  return (
    <Link to={`/events/${event.id}`} className={styles.heroCard}>
      <div className={styles.heroCardTopBar} />
      <div className={styles.heroCardBadge}>{statusLabel}</div>
      <div className={styles.heroCardTitle}>{event.name}</div>
      <div className={styles.heroCardSub}>{event.location} &middot; {event.competitionType}</div>
      <div className={styles.heroCardDate}>
        {date.toLocaleDateString('hr', { day:'numeric', month:'long', year:'numeric' })}
      </div>
      <div className={styles.heroCardStats}>
        <div className={styles.heroCardStat}>
          <span className={styles.heroCardNum}>{event.registrationCount}</span>
          <span className={styles.heroCardLabel}>Prijavljenih</span>
        </div>
        <div className={styles.heroCardStat}>
          <span className={styles.heroCardNum}>{spotsLeft}</span>
          <span className={styles.heroCardLabel}>Slobodnih</span>
        </div>
        <div className={styles.heroCardStat}>
          <span className={styles.heroCardNum}>{event.maxCapacity}</span>
          <span className={styles.heroCardLabel}>Kapacitet</span>
        </div>
      </div>
      <div className={styles.heroCardBar}>
        <div className={styles.heroCardFill} style={{ width: `${fillPct}%` }} />
      </div>
      <div className={styles.heroCardPct}>{fillPct}% popunjeno</div>
    </Link>
  );
}

export default function HomePage() {
  const { user, isOrganizer } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [featuredEvent, setFeaturedEvent] = useState(null);
  const [stats, setStats] = useState({ total: 0, open: 0 });

  useEffect(() => {
    eventsApi.getAll({})
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : [];
        setEvents(list.slice(0, 3));
        const open = list.filter(e => e.status === 'RegistrationOpen');
        setFeaturedEvent(open[0] || list[0] || null);
        setStats({ total: list.length, open: open.length });
      })
      .catch(() => {});
  }, []);

  return (
    <div className={styles.root}>

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroAccentLine} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>Platforma za amaterski motorsport</div>
          <h1 className={styles.heroTitle}>
            Motorsport.<br />
            <span className={styles.heroAccent}>Organized.</span>
          </h1>
          <p className={styles.heroSub}>
            Centralizirana platforma za organizaciju amaterskih motorsport natjecanja.
            Prijavi se, upravljaj vozilima i budi dio zajednice.
          </p>

          <div className={styles.heroCtas}>
            {user ? (
              <>
                <button className={styles.ctaPrimary} onClick={() => navigate('/events')}>
                  Pregledaj dogadjaje
                </button>
                {isOrganizer && (
                  <button className={styles.ctaSecondary} onClick={() => navigate('/events/create')}>
                    Kreiraj dogadjaj
                  </button>
                )}
              </>
            ) : (
              <>
                <Link to="/register" className={styles.ctaPrimary}>
                  Registriraj se besplatno
                </Link>
                <Link to="/login" className={styles.ctaSecondary}>
                  Prijavi se
                </Link>
              </>
            )}
          </div>
        </div>

        <div className={styles.heroVisual}>
          <FeaturedCard event={featuredEvent} />
        </div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────────────── */}
      <section className={styles.statsRow}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{stats.total}</span>
          <span className={styles.statLabel}>Ukupno dogadjaja</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>{stats.open}</span>
          <span className={styles.statLabel}>Otvorenih prijava</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>8</span>
          <span className={styles.statLabel}>Vrsta vozila</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>3</span>
          <span className={styles.statLabel}>Korisnicke role</span>
        </div>
      </section>

      {/* ─── EVENTS ───────────────────────────────────────────────────── */}
      {events.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Nadolazeca natjecanja</h2>
            <Link to="/events" className={styles.sectionLink}>Svi dogadjaji &#8594;</Link>
          </div>
          <div className={styles.eventsGrid}>
            {events.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        </section>
      )}

      {/* ─── FEATURES ─────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Sve na jednom mjestu</h2>
        </div>
        <div className={styles.featuresGrid}>
          {FEATURES.map(f => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────── */}
      {!user && (
        <section className={styles.ctaBanner}>
          <div className={styles.ctaBannerContent}>
            <h2 className={styles.ctaBannerTitle}>Spreman za start?</h2>
            <p className={styles.ctaBannerSub}>
              Priduzi se zajednici amaterskih motorsport vozaca i organizatora.
            </p>
            <div className={styles.ctaBannerBtns}>
              <Link to="/register" className={styles.ctaPrimary}>Registriraj se</Link>
              <Link to="/login" className={styles.ctaSecondarySmall}>Vec imas racun? Prijavi se</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
