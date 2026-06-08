import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { registrationsAPI } from '../../api/endpoints/registrations.api';
import { useNotification } from '../../hooks/useNotification';
import { REGISTRATION_STATUS_LABELS, REGISTRATION_STATUS_COLORS } from '../../config/constants';

export default function MyRegistrations() {
  const { data: registrations = [], isLoading, error, refetch } = useFetch(
    () => registrationsAPI.getMy(),
    []
  );
  const { success, error: notifyError } = useNotification();
  const [withdrawingId, setWithdrawingId] = useState(null);

  const handleWithdraw = async (registrationId) => {
    if (!window.confirm('Jeste li sigurni da želite povući prijavu?')) return;

    setWithdrawingId(registrationId);
    try {
      await registrationsAPI.withdraw(registrationId);
      success('Prijava je uspješno povučena!');
      refetch();
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri povlačenju prijave');
    } finally {
      setWithdrawingId(null);
    }
  };

  if (isLoading) return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.1rem' }}>⏳ Učitavanje...</div>;

  if (error) return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Moje Prijave</h1>
      <div style={{
        padding: '2rem',
        backgroundColor: 'rgba(230, 57, 70, 0.1)',
        color: '#E6393A',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        ❌ Greška pri učitavanju prijava
      </div>
    </div>
  );

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Moje Prijave 📋</h1>

      {registrations.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Nemate aktivnih prijava</p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Pregledajte dostupne događaje i prijavite se na neki od njih.</p>
          <a href="/events" style={{ 
            display: 'inline-block',
            padding: '0.8rem 1.5rem',
            backgroundColor: 'var(--primary)',
            color: 'white',
            borderRadius: '6px',
            textDecoration: 'none'
          }}>
            Pregledaj Događaje →
          </a>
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
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Događaj</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Tip Natjecanja</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Vozilo</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg.id} style={{ borderBottom: '1px solid #333', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(37, 37, 43, 0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '1rem' }}>
                    <strong>{reg.eventName || 'Događaj'}</strong><br />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      📅 {new Date(reg.eventDate).toLocaleDateString('hr-HR')}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{reg.competitionType || '-'}</td>
                  <td style={{ padding: '1rem' }}>{reg.vehicleName || '-'}</td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.4rem 0.8rem',
                      backgroundColor: REGISTRATION_STATUS_COLORS[reg.status] || '#666',
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: '500'
                    }}>
                      {REGISTRATION_STATUS_LABELS[reg.status] || reg.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    {reg.status !== 'WITHDRAWN' && reg.status !== 'REJECTED' ? (
                      <button
                        onClick={() => handleWithdraw(reg.id)}
                        disabled={withdrawingId === reg.id}
                        style={{
                          padding: '0.5rem 1rem',
                          backgroundColor: 'rgba(230, 57, 70, 0.2)',
                          border: '1px solid #E6393A',
                          color: '#E6393A',
                          borderRadius: '4px',
                          cursor: withdrawingId === reg.id ? 'not-allowed' : 'pointer',
                          fontSize: '0.9rem',
                          opacity: withdrawingId === reg.id ? 0.6 : 1,
                          transition: 'all 0.2s'
                        }}
                      >
                        {withdrawingId === reg.id ? '⏳' : '❌ Povuci'}
                      </button>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>-</span>
                    )}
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
