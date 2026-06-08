import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { eventsAPI } from '../../api/endpoints/events.api';
import { useNotification } from '../../hooks/useNotification';
import { COMPETITION_TYPES } from '../../config/constants';

export default function AllEvents() {
  const { data: events = [], isLoading, error, refetch } = useFetch(
    () => eventsAPI.getAll(),
    []
  );
  const { success, error: notifyError } = useNotification();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name?.toLowerCase().includes(search.toLowerCase()) ||
                         event.location?.toLowerCase().includes(search.toLowerCase());
    const matchesType = !typeFilter || event.competitionType === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleDelete = async (eventId, eventName) => {
    if (!window.confirm(`Jeste li sigurni da želite obrisati događaj "${eventName}"? Ova akcija će obrisati i sve vezane podatke.`))
      return;

    setDeletingId(eventId);
    try {
      await eventsAPI.delete(eventId);
      success(`Događaj "${eventName}" je uspješno obrisan!`);
      refetch();
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri brisanju događaja');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.1rem' }}>⏳ Učitavanje...</div>;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Svi Događaji 📅</h1>

      {/* Filters */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <input
          type="search"
          placeholder="Pretraži po nazivu, lokaciji..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '0.8rem',
            backgroundColor: '#25252b',
            border: '1px solid #333',
            borderRadius: '6px',
            color: 'white'
          }}
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{
            padding: '0.8rem',
            backgroundColor: '#25252b',
            border: '1px solid #333',
            borderRadius: '6px',
            color: 'white'
          }}
        >
          <option value="">Svi tipovi</option>
          {COMPETITION_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <div style={{ color: 'var(--text-muted)', padding: '0.8rem' }}>
          Događaja: <strong>{filteredEvents.length}</strong> / {events.length}
        </div>
      </div>

      {error && (
        <div style={{
          padding: '2rem',
          backgroundColor: 'rgba(230, 57, 70, 0.1)',
          color: '#E6393A',
          borderRadius: '8px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          ❌ Greška pri učitavanju događaja
        </div>
      )}

      {filteredEvents.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p>Nema pronađenih događaja</p>
        </div>
      ) : (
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
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Tip</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Lokacija</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Datum</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Kapacitet</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id} style={{ borderBottom: '1px solid #333', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(37, 37, 43, 0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '1rem' }}>
                    <strong>{event.name}</strong>
                  </td>
                  <td style={{ padding: '1rem' }}>{event.competitionType || '-'}</td>
                  <td style={{ padding: '1rem' }}>{event.location || '-'}</td>
                  <td style={{ padding: '1rem' }}>
                    {event.date ? new Date(event.date).toLocaleDateString('hr-HR') : '-'}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    {event.maxCapacity || '-'}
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
                        opacity: deletingId === event.id ? 0.6 : 1,
                        transition: 'all 0.2s'
                      }}
                    >
                      {deletingId === event.id ? '⏳' : '🗑️ Obriši'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
