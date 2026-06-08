import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { registrationsAPI } from '../../api/endpoints/registrations.api';
import { eventsAPI } from '../../api/endpoints/events.api';
import { useNotification } from '../../hooks/useNotification';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ResultsEntry() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { success, error: notifyError } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState({});

  const { data: event, isLoading: eventLoading } = useFetch(
    () => eventsAPI.getById(eventId),
    [eventId]
  );

  const { data: registrations = [], isLoading: regsLoading } = useFetch(
    () => registrationsAPI.getByEvent(eventId),
    [eventId]
  );

  const approvedRegistrations = registrations.filter(reg => reg.status === 'APPROVED');

  const handleResultChange = (registrationId, field, value) => {
    setResults(prev => ({
      ...prev,
      [registrationId]: {
        ...prev[registrationId],
        [field]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (approvedRegistrations.length === 0) {
      notifyError('Nema odobrenih prijava za unos rezultata');
      return;
    }

    const hasResults = Object.keys(results).some(key => results[key].position || results[key].time);
    if (!hasResults) {
      notifyError('Trebate unijeti bar jedan rezultat');
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: Povezati sa stvarnim API endpointom kada bude dostupan
      // Za sada je mock
      success('Rezultati su uspješno unijeti!');
      navigate('/organizer/dashboard');
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri unosu rezultata');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (eventLoading || regsLoading) return <LoadingSpinner />;

  if (!event) {
    return (
      <div style={{ padding: '2rem 5%' }}>
        <div style={{
          padding: '2rem',
          backgroundColor: 'rgba(230, 57, 70, 0.1)',
          color: '#E6393A',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          ❌ Događaj nije pronađen
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 5%' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Unos Rezultata 🏁</h1>
        <h2 style={{ fontSize: '1.3rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{event.name}</h2>
        <p style={{ color: 'var(--text-muted)' }}>
          📍 {event.location} • 📅 {new Date(event.date).toLocaleDateString('hr-HR')}
        </p>
      </div>

      {approvedRegistrations.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p>Nema odobrenih prijava za ovaj događaj</p>
          <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Prvo trebate odobriti prijave sudionika.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Odobreni Sudionici ({approvedRegistrations.length})</h2>

            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                backgroundColor: 'rgba(37, 37, 43, 0.6)',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--primary)' }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Sudionik</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Vozilo</th>
                    <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Pozicija</th>
                    <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Vrijeme (s)</th>
                    <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Točke</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedRegistrations.map((reg, index) => (
                    <tr key={reg.id} style={{ borderBottom: '1px solid #333' }}>
                      <td style={{ padding: '1rem' }}>
                        <strong>{reg.participantName || 'Sudionik'}</strong><br />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          {reg.participantEmail}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>{reg.vehicleName || '-'}</td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <input
                          type="number"
                          min="1"
                          placeholder="1"
                          value={results[reg.id]?.position || ''}
                          onChange={(e) => handleResultChange(reg.id, 'position', e.target.value)}
                          style={{
                            width: '70px',
                            padding: '0.5rem',
                            backgroundColor: '#25252b',
                            border: '1px solid #333',
                            borderRadius: '4px',
                            color: 'white',
                            textAlign: 'center'
                          }}
                        />
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="00.00"
                          value={results[reg.id]?.time || ''}
                          onChange={(e) => handleResultChange(reg.id, 'time', e.target.value)}
                          style={{
                            width: '100px',
                            padding: '0.5rem',
                            backgroundColor: '#25252b',
                            border: '1px solid #333',
                            borderRadius: '4px',
                            color: 'white',
                            textAlign: 'center'
                          }}
                        />
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <input
                          type="number"
                          min="0"
                          placeholder="0"
                          value={results[reg.id]?.points || ''}
                          onChange={(e) => handleResultChange(reg.id, 'points', e.target.value)}
                          style={{
                            width: '70px',
                            padding: '0.5rem',
                            backgroundColor: '#25252b',
                            border: '1px solid #333',
                            borderRadius: '4px',
                            color: 'white',
                            textAlign: 'center'
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', maxWidth: '600px' }}>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
              style={{
                padding: '0.8rem',
                opacity: isSubmitting ? 0.6 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? '⏳ Spremi...' : '✅ Spremi Rezultate'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/organizer/dashboard')}
              className="btn-secondary"
              style={{ padding: '0.8rem' }}
            >
              ❌ Odustani
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
