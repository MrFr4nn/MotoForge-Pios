import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import { Spinner, Alert } from '../../components/ui';
import EventForm from './EventForm';
import styles from './CreateEditPage.module.css';

export default function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    eventsApi.getById(id)
      .then(({ data }) => setEvent(data))
      .catch(() => setError('Događaj nije pronađen.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setError('');
    try {
      await eventsApi.update(id, data);
      navigate(`/events/${id}`);
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Ažuriranje nije uspjelo.');
    } finally { setSaving(false); }
  };

  if (loading) return <Spinner size="lg" center />;
  if (error && !event) return <Alert type="error">{error}</Alert>;

  return (
    <div className={styles.root}>
      <Link to="/my-events" className={styles.backLink}>← Natrag na moje događaje</Link>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Uredi događaj</h1>
        <p className={styles.pageSubtitle}>{event?.name}</p>
      </div>
      {event && (
        <EventForm
          initialData={event}
          onSubmit={handleSubmit}
          submitLabel="Spremi promjene"
          loading={saving}
          error={error}
        />
      )}
    </div>
  );
}
