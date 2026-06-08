import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { registrationsApi } from '../../api/index';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import { Spinner, Alert, Badge, Button, EmptyState } from '../../components/ui';
import styles from './EventResultsPage.module.css';
import api from '../../api/axiosInstance';

const FINISH_STATUS = ['Finished', 'DNS', 'DNF', 'DSQ'];
const FINISH_LABELS = { Finished: 'Zavrsio', DNS: 'DNS', DNF: 'DNF', DSQ: 'DSQ' };

function ResultRow({ reg, result, onSave, saving }) {
  const [form, setForm] = useState({
    time: result?.time || '',
    points: result?.points || '',
    finishStatus: result?.finishStatus || 'Finished',
    classPosition: result?.classPosition || '',
    overallPosition: result?.overallPosition || '',
  });
  const [changed, setChanged] = useState(false);

  const handleChange = (field, value) => {
    setForm(p => ({ ...p, [field]: value }));
    setChanged(true);
  };

  return (
    <div className={styles.resultRow}>
      <div className={styles.participantInfo}>
        <span className={styles.participantName}>{reg.participantName}</span>
        <span className={styles.participantVehicle}>{reg.vehicleDescription}</span>
        <span className={styles.participantClass}>{reg.competitionClassName}</span>
      </div>

      <div className={styles.resultFields}>
        <div className={styles.resultField}>
          <label className={styles.fieldLabel}>Pozicija (klasa)</label>
          <input
            className={styles.fieldInput}
            type="number" min="1"
            placeholder="1"
            value={form.classPosition}
            onChange={e => handleChange('classPosition', e.target.value)}
          />
        </div>
        <div className={styles.resultField}>
          <label className={styles.fieldLabel}>Pozicija (ukupno)</label>
          <input
            className={styles.fieldInput}
            type="number" min="1"
            placeholder="1"
            value={form.overallPosition}
            onChange={e => handleChange('overallPosition', e.target.value)}
          />
        </div>
        <div className={styles.resultField}>
          <label className={styles.fieldLabel}>Vrijeme (ss.mmm)</label>
          <input
            className={styles.fieldInput}
            type="text"
            placeholder="00:01:23.456"
            value={form.time}
            onChange={e => handleChange('time', e.target.value)}
          />
        </div>
        <div className={styles.resultField}>
          <label className={styles.fieldLabel}>Bodovi</label>
          <input
            className={styles.fieldInput}
            type="number" min="0"
            placeholder="0"
            value={form.points}
            onChange={e => handleChange('points', e.target.value)}
          />
        </div>
        <div className={styles.resultField}>
          <label className={styles.fieldLabel}>Status</label>
          <select
            className={styles.fieldSelect}
            value={form.finishStatus}
            onChange={e => handleChange('finishStatus', e.target.value)}
          >
            {FINISH_STATUS.map(s => (
              <option key={s} value={s}>{FINISH_LABELS[s]}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.resultActions}>
        {result && (
          <span className={`${styles.savedBadge} ${result.isPublished ? styles.published : ''}`}>
            {result.isPublished ? 'Objavljeno' : 'Spremljeno'}
          </span>
        )}
        {changed && (
          <Button
            size="sm"
            variant="primary"
            loading={saving}
            onClick={() => { onSave(reg.id, form, result?.id); setChanged(false); }}
          >
            Spremi
          </Button>
        )}
      </div>
    </div>
  );
}

export default function EventResultsPage() {
  const { id: eventId } = useParams();
  const { isOrganizer, isAdmin } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [evRes, regRes] = await Promise.all([
          eventsApi.getById(eventId),
          registrationsApi.getByEvent(eventId),
        ]);
        setEvent(evRes.data);
        const confirmed = (Array.isArray(regRes.data) ? regRes.data : [])
          .filter(r => r.status === 'Confirmed');
        setRegistrations(confirmed);

        // Pokusaj dohvatiti rezultate
        try {
          const resRes = await api.get(`/api/events/${eventId}/results`);
          const resMap = {};
          (Array.isArray(resRes.data) ? resRes.data : []).forEach(r => {
            resMap[r.registrationId] = r;
          });
          setResults(resMap);
        } catch {}
      } catch {
        setError('Greska pri ucitavanju podataka.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [eventId]);

  const handleSave = async (registrationId, form, existingResultId) => {
    setSavingId(registrationId);
    try {
      const payload = {
        registrationId,
        competitionClassId: registrations.find(r => r.id === registrationId)?.competitionClassId,
        time: form.time || null,
        points: form.points ? Number(form.points) : null,
        finishStatus: form.finishStatus,
        classPosition: form.classPosition ? Number(form.classPosition) : null,
        overallPosition: form.overallPosition ? Number(form.overallPosition) : null,
      };

      let res;
      if (existingResultId) {
        res = await api.put(`/api/results/${existingResultId}`, payload);
      } else {
        res = await api.post('/api/results', payload);
      }

      setResults(prev => ({ ...prev, [registrationId]: res.data }));
      addToast('Rezultat je uspjesno spremljen.', 'success');
    } catch (ex) {
      const msg = ex.response?.data;
      addToast(typeof msg === 'string' ? msg : 'Greska pri spremanju rezultata.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handlePublishAll = async () => {
    setPublishing(true);
    try {
      const unpublished = Object.values(results).filter(r => !r.isPublished);
      await Promise.all(unpublished.map(r => api.patch(`/api/results/${r.id}/publish`)));
      setResults(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(k => { updated[k] = { ...updated[k], isPublished: true }; });
        return updated;
      });
      addToast('Svi rezultati su objavljeni!', 'success');
    } catch {
      addToast('Greska pri objavljivanju rezultata.', 'error');
    } finally {
      setPublishing(false);
    }
  };

  const confirmedRegs = registrations.filter(r => r.status === 'Confirmed');
  const savedCount = Object.keys(results).length;
  const publishedCount = Object.values(results).filter(r => r.isPublished).length;

  if (loading) return <Spinner size="lg" center />;

  return (
    <div className={styles.root}>
      <Link to={`/events/${eventId}`} className={styles.backLink}>
        Natrag na dogadjaj
      </Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Rezultati</h1>
          {event && <p className={styles.pageSubtitle}>{event.name}</p>}
        </div>
        {savedCount > 0 && publishedCount < savedCount && (
          <Button variant="primary" loading={publishing} onClick={handlePublishAll}>
            Objavi sve rezultate ({savedCount - publishedCount})
          </Button>
        )}
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div className={styles.countRow}>
        <div className={styles.countCard}>
          <span className={styles.countNum}>{registrations.length}</span>
          <span className={styles.countLabel}>Potvrdenih prijava</span>
        </div>
        <div className={styles.countCard}>
          <span className={styles.countNum}>{savedCount}</span>
          <span className={styles.countLabel}>Unesenih rezultata</span>
        </div>
        <div className={styles.countCard}>
          <span className={styles.countNum}>{publishedCount}</span>
          <span className={styles.countLabel}>Objavljenih</span>
        </div>
      </div>

      {registrations.length === 0 ? (
        <EmptyState
          icon="◎"
          title="Nema potvrdenih prijava"
          message="Rezultate je moguce unijeti samo za potvrdene prijave."
        />
      ) : (
        <div className={styles.resultsList}>
          {registrations.map(reg => (
            <ResultRow
              key={reg.id}
              reg={reg}
              result={results[reg.id]}
              onSave={handleSave}
              saving={savingId === reg.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
