// src/pages/participant/Dashboard.jsx
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { statsAPI } from '../../api/endpoints/stats.api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ParticipantDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Dohvaćamo stvarne statistike s backenda
  const { data: stats, isLoading } = useFetch(() => statsAPI.getDashboardStats('PARTICIPANT'), []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
          VOZAČKI <span style={{ color: 'var(--primary)' }}>PANEL</span>
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Dobrodošao natrag, {user?.firstName}. Spreman za stazu?</p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        <StatCard title="Moje Prijave" value={stats?.myRegistrations || 0} icon="📋" />
        <StatCard title="Garaža" value={stats?.myVehicles || 0} icon="🏎️" />
        <StatCard title="Završene utrke" value={stats?.completedRaces || 0} icon="🏁" />
      </div>

      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>BRZE AKCIJE</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <button className="btn-primary" onClick={() => navigate('/events')} style={{ padding: '1.5rem' }}>
          🔍 PRONAĐI UTRKU
        </button>
        <button className="btn-secondary" onClick={() => navigate('/participant/vehicles')} style={{ padding: '1.5rem' }}>
          🔧 MOJA GARAŽA
        </button>
        <button className="btn-secondary" onClick={() => navigate('/participant/registrations')} style={{ padding: '1.5rem' }}>
          📄 MOJE PRIJAVE
        </button>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h3>
      <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)' }}>{value}</div>
    </div>
  );
}