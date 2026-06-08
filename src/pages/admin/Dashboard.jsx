import { useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { statsAPI } from '../../api/endpoints/stats.api';

export default function Admin() {
  const navigate = useNavigate();
  const { data: stats = {}, loading } = useFetch(
    () => statsAPI.getDashboardStats('ADMIN'),
    []
  );

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Administrator - Kontrolna Ploča 🛡️</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{loading ? '-' : stats.totalUsers || 0}</h2>
          <p>Registriranih korisnika</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{loading ? '-' : stats.totalEvents || 0}</h2>
          <p>Aktivnih događaja</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{loading ? '-' : stats.allRegistrations || 0}</h2>
          <p>Ukupnih prijava</p>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Upravljanje</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <button className="btn-primary" style={{ padding: '1rem' }} onClick={() => navigate('/admin/users')}>👥 Upravljanje korisnicima</button>
        <button className="btn-primary" style={{ padding: '1rem' }} onClick={() => navigate('/admin/events')}>📅 Svi događaji</button>
        <button className="btn-primary" style={{ padding: '1rem' }} onClick={() => navigate('/admin/registrations')}>📋 Sve prijave</button>
        <button className="btn-secondary" style={{ padding: '1rem' }}>📊 Izvještaji</button>
      </div>
    </div>
  );
}
