import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { eventsApi } from '../../api/events.api';
import EventForm from './EventForm';
import styles from './CreateEditPage.module.css';

export default function CreateEventPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const { data: event } = await eventsApi.create(data);
      navigate(`/events/${event.id}`);
    } catch (ex) {
      const msg = ex.response?.data;
      setError(typeof msg === 'string' ? msg : 'Kreiranje nije uspjelo. Provjeri unos.');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.root}>
      <Link to="/my-events" className={styles.backLink}>← Natrag na moje događaje</Link>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Novi događaj</h1>
        <p className={styles.pageSubtitle}>Kreiraj novi motorsport događaj</p>
      </div>
      <EventForm onSubmit={handleSubmit} submitLabel="Kreiraj događaj" loading={loading} error={error} />
    </div>
  );
}
