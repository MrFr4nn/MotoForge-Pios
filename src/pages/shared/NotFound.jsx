import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{
      height: '80vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '8rem', color: 'var(--primary)', margin: 0 }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Skrenuli ste s rute!</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Stranica koju tražite ne postoji ili je premještena.
      </p>
      <button className="btn-primary" onClick={() => navigate('/events')}>
        Povratak na stazu (Događaji)
      </button>
    </div>
  );
}