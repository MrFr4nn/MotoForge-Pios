import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { competitionsApi, registrationsApi, vehiclesApi } from '../../api/index';
import { useAuth } from '../../context/AuthContext';
import { Spinner, Alert, Badge, Button, Select, ConfirmDialog } from '../../components/ui';
import CompetitionClassManager from './CompetitionClassManager';
import styles from './EventDetailPage.module.css';

const VEHICLE_TYPE_LABELS = {
  0:'Naked', 1:'Sport', 2:'Touring', 3:'Enduro',
  4:'Supermoto', 5:'Scooter', 6:'Cruiser', 7:'Custom',
};

function TimerLinkBox({ eventId }) {
  const navigate = useNavigate();
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  const handleGo = () => {
    try {
      const url = new URL(link.trim());
      const pathParts = url.pathname.split('/');
      const timerIdx = pathParts.indexOf('timer');
      if (timerIdx > 0) {
        const eid = pathParts[timerIdx - 1];
        navigate(`/events/${eid}/timer${url.search}`);
      } else {
        setError('Nevazeci link. Kopiraj link od organizatora.');
      }
    } catch {
      if (link.includes('start=')) {
        navigate(`/events/${eventId}/timer?${link.split('?')[1] || link}`);
      } else {
        setError('Unesite valjani link za pracenje utrke.');
      }
    }
  };

  return (
    <div className={styles.timerLinkBox}>
      <div className={styles.timerLinkTitle}>Prati utrku uzivo</div>
      <p className={styles.timerLinkDesc}>Unesite link koji vam je poslao organizator:</p>
      <div className={styles.timerLinkRow}>
        <input
          className={styles.timerLinkInput}
          type="text"
          placeholder="Zalijepite link ovdje..."
          value={link}
          onChange={e => { setLink(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleGo()}
        />
        <button className={styles.timerLinkBtn} onClick={handleGo}>Otvori</button>
      </div>
      {error && <p className={styles.timerLinkError}>{error}</p>}
    </div>
  );
}

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isOrganizer, isAdmin } = useAuth();

  const [event, setEvent] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');
  const [registering, setRegistering] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [regForm, setRegForm] = useState({ vehicleId: '' });

  const loadCompetitions = useCallback(async () => {
    try {
      const res = await competitionsApi.getByEvent(id);
      setCompetitions(Array.isArray(res.data) ? res.data : []);
    } catch {}
  }, [id]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [evRes, compRes] = await Promise.all([
          eventsApi.getById(id),
          competitionsApi.getByEvent(id),
        ]);
        setEvent(evRes.data);
        setCompetitions(Array.isArray(compRes.data) ? compRes.data : []);
        if (user) {
          const vRes = await vehiclesApi.getMy();
          setVehicles(Array.isArray(vRes.data) ? vRes.data : []);
        }
      } catch { setError('Dogadjaj nije pronadjen.'); }
      finally { setLoading(false); }
    };
    load();
  }, [id, user]);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regForm.vehicleId) { setRegisterError('Odaberi vozilo.'); return; }
    setRegistering(true);
    setRegisterError('');
    try {
      await registrationsApi.create({
        eventId: id,
        competitionClassId: competitions[0]?.id || null,
        vehicleId: regForm.vehicleId,
      });
      setRegisterSuccess('Uspjesno si se prijavio na dogadjaj!');
      setShowRegisterForm(false);
      const evRes = await eventsApi.getById(id);
      setEvent(evRes.data);
    } catch (err) {
      const msg = err.response?.data;
      setRegisterError(typeof msg === 'string' ? msg : 'Prijava nije uspjela.');
    } finally { setRegistering(false); }
  };

  const handleCancelEvent = async () => {
    try {
      await eventsApi.changeStatus(id, 'Cancelled');
      navigate('/my-events');
    } catch { setError('Otkazivanje nije uspjelo.'); }
    setShowCancelDialog(false);
  };

  if (loading) return <Spinner size="lg" center />;
  if (error) return <Alert type="error">{error}</Alert>;
  if (!event) return null;

  const date = new Date(event.date);
  const regStart = new Date(event.registrationStart);
  const regEnd = new Date(event.registrationEnd);
  const spotsLeft = Math.max(0, event.maxCapacity - event.registrationCount);
  const canRegister = event.status === 'RegistrationOpen' && !!user && !isOrganizer && !isAdmin;
  const canManage = isOrganizer || isAdmin;
  const isGuest = !user;

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={showCancelDialog}
        title="Otkazivanje dogadjaja"
        message={`Jesi li siguran da zelis otkazati "${event.name}"?`}
        onConfirm={handleCancelEvent}
        onCancel={() => setShowCancelDialog(false)}
        confirmLabel="Otkazivanje"
        danger
      />

      <Link to="/events" className={styles.backLink}>Natrag na dogadjaje</Link>

      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerMeta}>
            <span className={styles.eventType}>{event.competitionType}</span>
            <Badge label={event.status} />
          </div>
          <h1 className={styles.eventTitle}>{event.name}</h1>
          <div className={styles.eventLocation}>
            <span aria-hidden="true">&#9678;</span> {event.location}
          </div>
        </div>

        {canManage && (
          <div className={styles.manageActions}>
            <Button variant="secondary" size="sm" onClick={() => navigate(`/events/${id}/edit`)}>Uredi</Button>
            <Button variant="secondary" size="sm" onClick={() => navigate(`/events/${id}/registrations`)}>Prijave</Button>
            <Button variant="secondary" size="sm" onClick={() => navigate(`/events/${id}/timer`)}>Timer</Button>
            <Button variant="danger" size="sm" onClick={() => setShowCancelDialog(true)}>Otkazivanje</Button>
          </div>
        )}
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{date.toLocaleDateString('hr', { day:'numeric', month:'long', year:'numeric' })}</span>
          <span className={styles.statLabel}>Datum natjecanja</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{event.registrationCount}</span>
          <span className={styles.statLabel}>Prijavljenih</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{spotsLeft}</span>
          <span className={styles.statLabel}>Slobodnih mjesta</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{event.maxCapacity}</span>
          <span className={styles.statLabel}>Max kapacitet</span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.mainCol}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Prijave</h2>
            <div className={styles.regPeriod}>
              <div className={styles.regDate}>
                <span className={styles.regDateLabel}>Pocetak prijava</span>
                <span className={styles.regDateVal}>{regStart.toLocaleDateString('hr', { day:'numeric', month:'long', year:'numeric' })}</span>
              </div>
              <div className={styles.regArrow}>&#8594;</div>
              <div className={styles.regDate}>
                <span className={styles.regDateLabel}>Kraj prijava</span>
                <span className={styles.regDateVal}>{regEnd.toLocaleDateString('hr', { day:'numeric', month:'long', year:'numeric' })}</span>
              </div>
            </div>
          </div>

          {event.eligibleVehicleTypes?.length > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Dopustene vrste vozila</h2>
              <div className={styles.vehicleTypes}>
                {event.eligibleVehicleTypes.map(t => (
                  <span key={t} className={styles.vehicleTypeTag}>{VEHICLE_TYPE_LABELS[t] || t}</span>
                ))}
              </div>
            </div>
          )}

          {canManage ? (
            <CompetitionClassManager eventId={id} competitions={competitions} onUpdate={loadCompetitions} />
          ) : competitions.length > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Klase natjecanja</h2>
              <div className={styles.classList}>
                {competitions.map(c => (
                  <div key={c.id} className={styles.classItem}>
                    <span className={styles.className}>{c.name}</span>
                    {c.description && <span className={styles.classDesc}>{c.description}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Organizator</h2>
            <p className={styles.organizerName}>{event.organizerName}</p>
          </div>
        </div>

        <div className={styles.sideCol}>
          {registerSuccess && <Alert type="success">{registerSuccess}</Alert>}

          {/* Prijava - samo Participant kad su prijave otvorene */}
          {canRegister && !showRegisterForm && (
            <div className={styles.registerBox}>
              <div className={styles.registerBoxHeader}>
                <span className={styles.registerBoxTitle}>Prijave otvorene</span>
                <span className={styles.registerBoxSpots}>
                  {spotsLeft > 0 ? `${spotsLeft} mjesta dostupno` : 'Lista cekanja'}
                </span>
              </div>
              <Button variant="primary" size="lg" fullWidth onClick={() => setShowRegisterForm(true)}>
                Prijavi se na dogadjaj
              </Button>
            </div>
          )}

          {canRegister && showRegisterForm && (
            <div className={styles.registerForm}>
              <h3 className={styles.registerFormTitle}>Prijava na natjecanje</h3>
              {registerError && <Alert type="error" onClose={() => setRegisterError('')}>{registerError}</Alert>}
              <form onSubmit={handleRegister}>
                <div className={styles.registerFields}>
                  <Select id="vehicle" label="Odaberi vozilo" value={regForm.vehicleId}
                    onChange={e => setRegForm(p => ({ ...p, vehicleId: e.target.value }))}>
                    <option value="">Odaberi vozilo...</option>
                    {vehicles.map(v => (
                      <option key={v.id} value={v.id}>
                        {v.year} {v.make} {v.model} ({VEHICLE_TYPE_LABELS[v.type]})
                      </option>
                    ))}
                  </Select>
                  {vehicles.length === 0 && (
                    <p className={styles.noVehicles}>
                      Nemas registriranih vozila. <Link to="/vehicles">Dodaj vozilo</Link> prvo.
                    </p>
                  )}
                </div>
                <div className={styles.registerFormActions}>
                  <Button type="button" variant="ghost" onClick={() => setShowRegisterForm(false)}>Odustani</Button>
                  <Button type="submit" variant="primary" loading={registering} disabled={vehicles.length === 0}>
                    Potvrdi prijavu
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Gost - unos linka */}
          {isGuest && <TimerLinkBox eventId={id} />}

          {/* Gost - prijava prompt */}
          {isGuest && (
            <div className={styles.loginPrompt}>
              <p>Prijavi se kako bi se mogao prijaviti na natjecanje.</p>
              <Link to="/login"><Button variant="primary" fullWidth>Prijavi se</Button></Link>
            </div>
          )}

          {/* Svi prijavljeni - timer gumb */}
          {user && (
            <Button variant="secondary" fullWidth onClick={() => navigate(`/events/${id}/timer`)}>
              Prati utrku uzivo
            </Button>
          )}

          {/* Svi - rezultati */}
          <Button variant="secondary" fullWidth onClick={() => navigate(`/events/${id}/results`)}>
            Pogledaj rezultate
          </Button>
        </div>
      </div>
    </div>
  );
}
