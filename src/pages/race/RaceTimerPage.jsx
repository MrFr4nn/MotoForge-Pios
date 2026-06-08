import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { useAuth } from '../../context/AuthContext';
import styles from './RaceTimerPage.module.css';

const PRESETS = [
  { label: '15 min', seconds: 15 * 60 },
  { label: '20 min', seconds: 20 * 60 },
  { label: '30 min', seconds: 30 * 60 },
  { label: '45 min', seconds: 45 * 60 },
  { label: '60 min', seconds: 60 * 60 },
  { label: '90 min', seconds: 90 * 60 },
  { label: '2 sata', seconds: 120 * 60 },
];

function formatTime(totalSeconds) {
  if (totalSeconds < 0) totalSeconds = 0;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function formatElapsed(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

// Kljuc za localStorage
const storageKey = (eventId) => `motoforge_timer_${eventId}`;

// Spremi stanje timera u localStorage
function saveTimerState(eventId, state) {
  try {
    localStorage.setItem(storageKey(eventId), JSON.stringify(state));
  } catch {}
}

// Ucitaj stanje timera iz localStorage
function loadTimerState(eventId) {
  try {
    const raw = localStorage.getItem(storageKey(eventId));
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// Obrisi stanje timera
function clearTimerState(eventId) {
  try { localStorage.removeItem(storageKey(eventId)); } catch {}
}

function GuestLinkInput() {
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
      setError('Unesite valjani link za pracenje utrke.');
    }
  };

  return (
    <div className={styles.guestBox}>
      <div className={styles.guestIcon}>◈</div>
      <h2 className={styles.guestTitle}>Pracenje utrke uzivo</h2>
      <p className={styles.guestDesc}>Unesite link koji vam je poslao organizator:</p>
      <div className={styles.guestInput}>
        <input
          className={styles.linkInput}
          type="text"
          placeholder="Zalijepite link ovdje..."
          value={link}
          onChange={e => { setLink(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleGo()}
        />
        <button className={styles.linkBtn} onClick={handleGo}>Otvori</button>
      </div>
      {error && <p className={styles.guestError}>{error}</p>}
    </div>
  );
}

export default function RaceTimerPage() {
  const { id: eventId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isOrganizer, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('idle');
  const [duration, setDuration] = useState(30 * 60);
  const [customMinutes, setCustomMinutes] = useState('');
  const [remaining, setRemaining] = useState(30 * 60);
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [pausedAt, setPausedAt] = useState(null);
  const [laps, setLaps] = useState([]);
  const [copied, setCopied] = useState(false);

  const intervalRef = useRef(null);
  const pollingRef = useRef(null);
  const canControl = isOrganizer || isAdmin;
  const isGuest = !user;

  useEffect(() => {
    if (eventId) {
      eventsApi.getById(eventId)
        .then(({ data }) => setEvent(data))
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [eventId]);

  // Inicijalizacija — provjeri URL params, pa localStorage
  useEffect(() => {
    const urlStart = searchParams.get('start');
    const urlDuration = searchParams.get('duration');
    const urlStatus = searchParams.get('status');

    if (urlStart && urlDuration && urlStatus) {
      // Ima URL parametre — koristi ih
      initFromParams(parseInt(urlStart), parseInt(urlDuration), urlStatus, parseInt(searchParams.get('remaining') || urlDuration));
    } else if (eventId) {
      // Nema URL parametre — provjeri localStorage
      const saved = loadTimerState(eventId);
      if (saved && saved.status !== 'idle') {
        initFromParams(saved.startTime, saved.duration, saved.status, saved.remaining);
      }
    }
  }, []);

  const initFromParams = (start, dur, st, rem) => {
    setDuration(dur);
    setStartTime(start);

    if (st === 'running') {
      const now = Date.now();
      const elapsedSec = (now - start) / 1000;
      const remSec = Math.max(0, dur - elapsedSec);
      setElapsed(elapsedSec);
      setRemaining(remSec);
      setStatus(remSec > 0 ? 'running' : 'finished');
    } else if (st === 'paused') {
      setStatus('paused');
      setRemaining(rem);
      setElapsed(dur - rem);
    } else if (st === 'finished') {
      setStatus('finished');
      setRemaining(0);
      setElapsed(dur);
    }
  };

  // Polling localStorage za Participante — osvjezavaju svakih 2s
  useEffect(() => {
    if (!canControl && !isGuest && eventId) {
      pollingRef.current = setInterval(() => {
        const saved = loadTimerState(eventId);
        if (saved && saved.status !== 'idle' && status === 'idle') {
          initFromParams(saved.startTime, saved.duration, saved.status, saved.remaining);
        }
      }, 2000);
    }
    return () => clearInterval(pollingRef.current);
  }, [canControl, isGuest, eventId, status]);

  // Tick
  useEffect(() => {
    if (status === 'running' && startTime) {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsedSec = (now - startTime) / 1000;
        const rem = Math.max(0, duration - elapsedSec);
        setElapsed(elapsedSec);
        setRemaining(rem);

        if (rem <= 0) {
          setStatus('finished');
          setRemaining(0);
          clearInterval(intervalRef.current);
          if (canControl && eventId) {
            saveTimerState(eventId, { status: 'finished', startTime, duration, remaining: 0 });
          }
          setTimeout(() => navigate(`/events/${eventId}/results`), 3000);
        }
      }, 100);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [status, startTime, duration]);

  const updateState = useCallback((newStatus, newStart, newDuration, newRemaining) => {
    const state = { status: newStatus, startTime: newStart, duration: newDuration, remaining: newRemaining };
    if (eventId) saveTimerState(eventId, state);

    const params = { start: String(newStart), duration: String(newDuration), status: newStatus };
    if (newRemaining !== undefined) params.remaining = String(Math.round(newRemaining));
    setSearchParams(params, { replace: true });
  }, [eventId, setSearchParams]);

  const handleStart = () => {
    const now = Date.now();
    setStartTime(now);
    setStatus('running');
    setRemaining(duration);
    setElapsed(0);
    setLaps([]);
    updateState('running', now, duration, duration);
  };

  const handlePause = () => {
    setStatus('paused');
    setPausedAt(Date.now());
    clearInterval(intervalRef.current);
    updateState('paused', startTime, duration, remaining);
  };

  const handleResume = () => {
    const pauseDuration = Date.now() - pausedAt;
    const newStart = startTime + pauseDuration;
    setStartTime(newStart);
    setStatus('running');
    setPausedAt(null);
    updateState('running', newStart, duration, remaining);
  };

  const handleStop = () => {
    setStatus('finished');
    setRemaining(0);
    clearInterval(intervalRef.current);
    updateState('finished', startTime, duration, 0);
  };

  const handleReset = () => {
    setStatus('idle');
    setRemaining(duration);
    setElapsed(0);
    setStartTime(null);
    setPausedAt(null);
    setLaps([]);
    if (eventId) clearTimerState(eventId);
    setSearchParams({}, { replace: true });
  };

  const handleLap = () => {
    if (status !== 'running') return;
    setLaps(prev => [...prev, { num: prev.length + 1, elapsed, time: new Date().toLocaleTimeString('hr') }]);
  };

  const handleDurationChange = (seconds) => {
    setDuration(seconds);
    if (status === 'idle') setRemaining(seconds);
  };

  const handleCustomDuration = () => {
    const mins = parseInt(customMinutes);
    if (mins > 0 && mins <= 1440) { handleDurationChange(mins * 60); setCustomMinutes(''); }
  };

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/events/${eventId}/timer${window.location.search}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pct = duration > 0 ? Math.max(0, (remaining / duration) * 100) : 0;
  const isWarning = pct < 25 && pct > 0 && status === 'running';
  const isDanger = pct < 10 && pct > 0 && status === 'running';

  // Gost bez linka
  if (isGuest && !searchParams.get('start')) {
    return <div className={styles.root}><GuestLinkInput /></div>;
  }

  if (loading) return <div className={styles.loading}>Ucitavanje...</div>;

  return (
    <div className={styles.root}>
      {eventId && (
        <Link to={`/events/${eventId}`} className={styles.backLink}>Natrag na dogadjaj</Link>
      )}

      {event && (
        <div className={styles.eventInfo}>
          <span className={styles.eventName}>{event.name}</span>
          <span className={styles.eventMeta}>{event.location} · {event.competitionType}</span>
        </div>
      )}

      <div className={`${styles.timerCard} ${isWarning ? styles.warning : ''} ${isDanger ? styles.danger : ''} ${status === 'finished' ? styles.finished : ''}`}>
        <div className={styles.timerLabel}>
          {status === 'idle' && 'SPREMAN'}
          {status === 'running' && 'UTRKA U TIJEKU'}
          {status === 'paused' && 'PAUZIRANO'}
          {status === 'finished' && 'UTRKA ZAVRSENA'}
        </div>

        <div className={styles.timerDisplay}>
          <span className={styles.timerMain}>{formatTime(remaining)}</span>
          <span className={styles.timerSub}>preostalo</span>
        </div>

        <div className={styles.progressBar}>
          <div className={`${styles.progressFill} ${isWarning ? styles.progressWarning : ''} ${isDanger ? styles.progressDanger : ''}`}
            style={{ width: `${pct}%` }} />
        </div>

        {status !== 'idle' && (
          <div className={styles.elapsed}>
            Proslo: {formatElapsed(elapsed)} &nbsp;/&nbsp; Ukupno: {formatTime(duration)}
          </div>
        )}

        {status === 'finished' && (
          <div className={styles.finishedMsg}>Rezultati ce se prikazati automatski...</div>
        )}
      </div>

      {/* Kontrole - samo organizator/admin */}
      {canControl && (
        <div className={styles.controls}>
          {status === 'idle' && (
            <>
              <div className={styles.durationSection}>
                <div className={styles.durationLabel}>Trajanje utrke</div>
                <div className={styles.presets}>
                  {PRESETS.map(p => (
                    <button key={p.seconds}
                      className={`${styles.presetBtn} ${duration === p.seconds ? styles.presetActive : ''}`}
                      onClick={() => handleDurationChange(p.seconds)}>
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className={styles.customDuration}>
                  <input className={styles.customInput} type="number" min="1" max="1440"
                    placeholder="Vlastito trajanje (min)" value={customMinutes}
                    onChange={e => setCustomMinutes(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleCustomDuration()} />
                  <button className={styles.customBtn} onClick={handleCustomDuration}>Postavi</button>
                </div>
              </div>
              <button className={styles.btnStart} onClick={handleStart}>POKRENI UTRKU</button>
            </>
          )}

          {status === 'running' && (
            <div className={styles.runningControls}>
              <button className={styles.btnLap} onClick={handleLap}>KRUG</button>
              <button className={styles.btnPause} onClick={handlePause}>PAUZA</button>
              <button className={styles.btnStop} onClick={handleStop}>ZAUSTAVI</button>
            </div>
          )}

          {status === 'paused' && (
            <div className={styles.runningControls}>
              <button className={styles.btnStart} onClick={handleResume}>NASTAVI</button>
              <button className={styles.btnStop} onClick={handleStop}>ZAUSTAVI</button>
            </div>
          )}

          {status === 'finished' && (
            <div className={styles.runningControls}>
              <button className={styles.btnReset} onClick={handleReset}>NOVI TIMER</button>
              <button className={styles.btnResults} onClick={() => navigate(`/events/${eventId}/results/manage`)}>
                UNESI REZULTATE
              </button>
            </div>
          )}
        </div>
      )}

      {/* Share link */}
      {(status === 'running' || status === 'paused') && eventId && canControl && (
        <div className={styles.shareBox}>
          <div className={styles.shareLabel}>Podijeli link za pracenje uzivo (za goste)</div>
          <div className={styles.shareUrl}>
            {`${window.location.origin}/events/${eventId}/timer${window.location.search}`}
          </div>
          <button className={styles.shareBtn} onClick={handleCopyLink}>
            {copied ? 'Kopirano!' : 'Kopiraj link'}
          </button>
        </div>
      )}

      {/* Info za participanta kad timer nije pokrenut */}
      {!canControl && !isGuest && status === 'idle' && (
        <div className={styles.viewerInfo}>
          <div className={styles.viewerIcon}>◈</div>
          <p>Timer jos nije pokrenut.</p>
          <p>Stranica ce se automatski osvjeziti kad organizator pokrene utrku.</p>
        </div>
      )}

      {/* Lap times */}
      {laps.length > 0 && (
        <div className={styles.lapsSection}>
          <h3 className={styles.lapsTitle}>Krugovi</h3>
          <div className={styles.lapsList}>
            {[...laps].reverse().map(lap => (
              <div key={lap.num} className={styles.lapRow}>
                <span className={styles.lapNum}>Krug {lap.num}</span>
                <span className={styles.lapElapsed}>{formatElapsed(lap.elapsed)}</span>
                <span className={styles.lapTime}>{lap.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
