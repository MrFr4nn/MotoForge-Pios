import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { eventsAPI } from '../../api/endpoints/events.api';
import { useNotification } from '../../hooks/useNotification';

export default function OrganizerDashboard() {
  const navigate = useNavigate();
  const { error: notifyError } = useNotification();
  const [deletingId, setDeletingId] = useState(null);

  const { data: events = [], isLoading, error, refetch } = useFetch(
    () => eventsAPI.getMy(),
    []
  );

  const handleEdit = (eventId) => {
    navigate(`/organizer/edit-event/${eventId}`);
  };

  const handleManageRegistrations = (eventId) => {
    navigate(`/organizer/registrations/${eventId}`);
  };

  const handleEnterResults = (eventId) => {
    navigate(`/organizer/results/${eventId}`);
  };

  const handleDelete = async (eventId, eventName) => {
    if (!window.confirm(`Jeste li sigurni da želite obrisati događaj "${eventName}"?`))
      return;

    setDeletingId(eventId);
    try {
      await eventsAPI.delete(eventId);
      refetch();
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri brisanju događaja');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.1rem' }}>⏳ Učitavanje...</div>;

  const activeEvents = events.filter(e => new Date(e.date) > new Date());
  const pastEvents = events.filter(e => new Date(e.date) <= new Date());

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Organizator - Moji Događaji 📅</h1>
      
      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            {activeEvents.length}
          </h2>
          <p>Aktivnih Događaja</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            {events.length}
          </h2>
          <p>Ukupnih Događaja</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
            {pastEvents.length}
          </h2>
          <p>Završenih Događaja</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <button 
          onClick={() => navigate('/organizer/create-event')}
          className="btn-primary" 
          style={{ padding: '1rem' }}
        >
          ➕ Kreiraj Događaj
        </button>
        <button 
          onClick={() => navigate('/participant/profile')}
          className="btn-secondary" 
          style={{ padding: '1rem' }}
        >
          👤 Profil
        </button>
      </div>

      {error && (
        <div style={{
          padding: '2rem',
          backgroundColor: 'rgba(230, 57, 70, 0.1)',
          color: '#E6393A',
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          ❌ Greška pri učitavanju događaja
        </div>
      )}

      {events.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Nemate kreiranih događaja</p>
          <button 
            onClick={() => navigate('/organizer/create-event')}
            className="btn-primary"
            style={{ padding: '0.8rem 1.5rem' }}
          >
            ➕ Kreiraj Prvi Događaj
          </button>
        </div>
      ) : (
        <>
          {/* Active Events */}
          {activeEvents.length > 0 && (
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                🔴 Aktivni Događaji ({activeEvents.length})
              </h2>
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
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Naziv</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Lokacija</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Datum</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Akcije</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeEvents.map((event) => (
                      <tr key={event.id} style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '1rem' }}>
                          <strong>{event.name}</strong><br />
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {event.competitionType}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>{event.location}</td>
                        <td style={{ padding: '1rem' }}>
                          {new Date(event.date).toLocaleDateString('hr-HR')}
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                            <button
                              onClick={() => handleManageRegistrations(event.id)}
                              style={{
                                padding: '0.5rem 0.75rem',
                                backgroundColor: 'rgba(33, 150, 243, 0.2)',
                                border: '1px solid #2196F3',
                                color: '#2196F3',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.85rem'
                              }}
                            >
                              📋 Prijave
                            </button>
                            <button
                              onClick={() => handleEnterResults(event.id)}
                              style={{
                                padding: '0.5rem 0.75rem',
                                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                                border: '1px solid #4CAF50',
                                color: '#4CAF50',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.85rem'
                              }}
                            >
                              🏁 Rezultati
                            </button>
                            <button
                              onClick={() => handleEdit(event.id)}
                              style={{
                                padding: '0.5rem 0.75rem',
                                backgroundColor: 'rgba(255, 152, 0, 0.2)',
                                border: '1px solid #FF9800',
                                color: '#FF9800',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.85rem'
                              }}
                            >
                              ✏️ Uredi
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Past Events */}
          {pastEvents.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                ⚪ Završeni Događaji ({pastEvents.length})
              </h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  backgroundColor: 'rgba(37, 37, 43, 0.6)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  opacity: 0.7
                }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #666' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Naziv</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Lokacija</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Datum</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Akcija</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pastEvents.map((event) => (
                      <tr key={event.id} style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '1rem' }}>
                          <strong>{event.name}</strong><br />
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {event.competitionType}
                          </span>
                        </td>
                        <td style={{ padding: '1rem' }}>{event.location}</td>
                        <td style={{ padding: '1rem' }}>
                          {new Date(event.date).toLocaleDateString('hr-HR')}
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => handleDelete(event.id, event.name)}
                            disabled={deletingId === event.id}
                            style={{
                              padding: '0.5rem 1rem',
                              backgroundColor: 'rgba(230, 57, 70, 0.2)',
                              border: '1px solid #E6393A',
                              color: '#E6393A',
                              borderRadius: '4px',
                              cursor: deletingId === event.id ? 'not-allowed' : 'pointer',
                              fontSize: '0.9rem',
                              opacity: deletingId === event.id ? 0.6 : 1
                            }}
                          >
                            {deletingId === event.id ? '⏳' : '🗑️'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
