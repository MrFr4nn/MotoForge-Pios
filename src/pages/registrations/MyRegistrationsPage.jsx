import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { registrationsApi } from '../../api/index';
import { Badge, Alert, Spinner, EmptyState, Button, ConfirmDialog } from '../../components/ui';
import styles from './RegistrationsPage.module.css';

const STATUS_HR = {
  Pending: 'Na čekanju', Confirmed: 'Potvrđeno',
  Rejected: 'Odbijeno', Withdrawn: 'Povučeno',
};

export default function MyRegistrationsPage() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [withdrawTarget, setWithdrawTarget] = useState(null);
  const [withdrawing, setWithdrawing] = useState(false);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const { data } = await registrationsApi.getMy();
      setRegistrations(Array.isArray(data) ? data : []);
    } catch { setError('Greška pri učitavanju prijava.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRegistrations(); }, []);

  const handleWithdraw = async () => {
    if (!withdrawTarget) return;
    setWithdrawing(true);
    try {
      await registrationsApi.withdraw(withdrawTarget.id);
      setRegistrations(r => r.map(x => x.id === withdrawTarget.id ? { ...x, status: 'Withdrawn' } : x));
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Povlačenje nije uspjelo.');
    } finally { setWithdrawing(false); setWithdrawTarget(null); }
  };

  const canWithdraw = reg => reg.status === 'Pending' || reg.status === 'Confirmed';

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={!!withdrawTarget}
        title="Povuci prijavu"
        message={withdrawTarget ? `Jesi li siguran da želiš povući prijavu za "${withdrawTarget.eventName}"?` : ''}
        onConfirm={handleWithdraw}
        onCancel={() => setWithdrawTarget(null)}
        confirmLabel="Povuci prijavu"
        danger
      />

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Moje prijave</h1>
          <p className={styles.pageSubtitle}>{registrations.length} ukupno prijava</p>
        </div>
        <Link to="/events">
          <Button variant="secondary">Pretraži događaje</Button>
        </Link>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

      {loading ? <Spinner size="lg" center /> : registrations.length === 0 ? (
        <EmptyState icon="◎" title="Nemaš prijava" message="Prijavi se na neki događaj kako bi ovdje vidio svoje prijave."
          action={<Link to="/events"><Button variant="primary">Pogledaj događaje</Button></Link>} />
      ) : (
        <div className={styles.list}>
          {registrations.map(reg => {
            const date = new Date(reg.registeredAt);
            return (
              <div key={reg.id} className={styles.regCard}>
                <div className={styles.regCardLeft}>
                  <div className={styles.regCardTop}>
                    <Badge label={reg.status} />
                    {reg.isWaitingList && (
                      <span className={styles.waitingBadge}>Lista čekanja</span>
                    )}
                    {reg.startNumber && (
                      <span className={styles.startNum}>#{reg.startNumber}</span>
                    )}
                  </div>
                  <Link to={`/events/${reg.eventId}`} className={styles.regEventName}>
                    {reg.eventName}
                  </Link>
                  <div className={styles.regMeta}>
                    <span className={styles.regMetaItem}>
                      <span className={styles.regMetaLabel}>Klasa:</span> {reg.competitionClassName}
                    </span>
                    <span className={styles.regMetaDot}>·</span>
                    <span className={styles.regMetaItem}>
                      <span className={styles.regMetaLabel}>Vozilo:</span> {reg.vehicleDescription}
                    </span>
                  </div>
                  <div className={styles.regDate}>
                    Prijavljeno: {date.toLocaleDateString('hr', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>
                <div className={styles.regCardRight}>
                  {canWithdraw(reg) && (
                    <Button variant="danger" size="sm" onClick={() => setWithdrawTarget(reg)}>
                      Povuci prijavu
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
