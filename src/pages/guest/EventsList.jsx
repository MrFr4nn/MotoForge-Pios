import { useFetch } from '../../hooks/useFetch';
import { eventsAPI } from '../../api/endpoints/events.api';
import { Link } from 'react-router-dom';

export default function EventsList() {
  const { data: events, isLoading, error } = useFetch(() => eventsAPI.getAll(), []);

  if (isLoading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Učitavanje...</div>;

  if (error) return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--primary)' }}>Greška: {error}</div>;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Nadolazeći <span style={{ color: 'var(--primary)' }}>Događaji</span></h1>
      
      {!events || events.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Nema dostupnih događaja
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {events.map(event => (
            <Link to={`/events/${event.id}`} key={event.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card" style={{ padding: '1.5rem', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>{event.competitionType}</div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{event.name}</h3>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <p>📍 {event.location}</p>
                  <p>📅 {new Date(event.date).toLocaleDateString('hr-HR')}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}