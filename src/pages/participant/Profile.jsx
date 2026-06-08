import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../hooks/useNotification';
import { authAPI } from '../../api/endpoints/auth.api';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { success, error: notifyError } = useNotification();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      await authAPI.deleteAccount();
      success('Vaš račun je uspješno obrisan!');
      logout();
      navigate('/');
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri brisanju računa');
      setIsDeleting(false);
    }
  };

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Moj Profil 👤</h1>

      <div className="glass-card" style={{ padding: '2rem', maxWidth: '600px' }}>
        <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #333' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Podaci o Korisniku</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Ime</label>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.firstName || '-'}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Prezime</label>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.lastName || '-'}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Email</label>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>{user?.email || '-'}</p>
          </div>

          <div style={{ marginBottom: '0' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>Uloga</label>
            <p style={{ fontSize: '1.1rem', margin: 0, color: 'var(--primary)', fontWeight: 'bold' }}>
              {user?.role === 'PARTICIPANT' ? '🏁 Sudionik' : 
               user?.role === 'ORGANIZER' ? '📅 Organizator' :
               user?.role === 'ADMIN' ? '🛡️ Administrator' : user?.role}
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <button
            onClick={handleLogout}
            className="btn-primary"
            style={{ padding: '0.8rem' }}
          >
            🚪 Odjava
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            style={{
              padding: '0.8rem',
              background: 'rgba(230, 57, 70, 0.1)',
              border: '1px solid var(--primary)',
              color: 'var(--primary)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
          >
            🗑️ Obriši Račun
          </button>
        </div>

        {/* Additional Info */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: 'rgba(255, 193, 7, 0.1)',
          border: '1px solid rgba(255, 193, 7, 0.3)',
          borderRadius: '6px'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            💡 Trebate pomoć? <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Kontaktirajte nas</a>
          </p>
        </div>
      </div>

      {/* Delete Account Confirmation Dialog */}
      {showDeleteConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="glass-card" style={{ padding: '2rem', maxWidth: '400px', width: '90%' }}>
            <h2 style={{ marginBottom: '1rem', color: '#E6393A' }}>⚠️ Obriši Račun</h2>
            <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
              Jeste li sigurni? Ova akcija se ne može opozvati.
            </p>
            <p style={{
              padding: '1rem',
              backgroundColor: 'rgba(230, 57, 70, 0.1)',
              borderRadius: '4px',
              marginBottom: '2rem',
              fontSize: '0.9rem',
              color: '#E6393A'
            }}>
              • Vaš račun će biti trajno obrisan<br />
              • Sve vaše podatke će biti izbrisane<br />
              • Sve aktivne prijave će biti povučene
            </p>

            <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <strong>Tipka email:</strong> {user?.email}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <button
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                style={{
                  padding: '0.8rem',
                  backgroundColor: '#E6393A',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: isDeleting ? 'not-allowed' : 'pointer',
                  fontWeight: '600',
                  opacity: isDeleting ? 0.6 : 1,
                  transition: 'all 0.2s'
                }}
              >
                {isDeleting ? '⏳ Brišem...' : '🗑️ Obriši'}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                className="btn-secondary"
                style={{ padding: '0.8rem' }}
              >
                ❌ Odustani
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
