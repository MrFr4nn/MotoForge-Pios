import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { registrationsAPI } from '../../api/endpoints/registrations.api';
import { useNotification } from '../../hooks/useNotification';
import { REGISTRATION_STATUS_LABELS, REGISTRATION_STATUS_COLORS, REGISTRATION_STATUSES } from '../../config/constants';

// Mock API za sve prijave - ako ne postoji endpoint, trebam ga ili koristiti mock
const getAllRegistrationsAPI = async () => {
  try {
    const myRegs = await registrationsAPI.getMy();
    return myRegs;
  } catch {
    return { data: [] };
  }
};

export default function AllRegistrations() {
  const { data: registrations = [], isLoading, error, refetch } = useFetch(
    getAllRegistrationsAPI,
    []
  );
  const { success, error: notifyError } = useNotification();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState({});

  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = reg.eventName?.toLowerCase().includes(search.toLowerCase()) ||
                         reg.participantName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || reg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (registrationId, newStatus) => {
    setUpdatingId(registrationId);
    try {
      await registrationsAPI.updateStatus(registrationId, { status: newStatus });
      success('Status prijave je uspješno promijenjen!');
      refetch();
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri promjeni statusa');
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.1rem' }}>⏳ Učitavanje...</div>;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Sve Prijave 📋</h1>

      {/* Filters */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <input
          type="search"
          placeholder="Pretraži po članku, korisniku..."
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
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '0.8rem',
            backgroundColor: '#25252b',
            border: '1px solid #333',
            borderRadius: '6px',
            color: 'white'
          }}
        >
          <option value="">Svi statusi</option>
          {Object.entries(REGISTRATION_STATUSES).map(([key, value]) => (
            <option key={value} value={value}>{REGISTRATION_STATUS_LABELS[value]}</option>
          ))}
        </select>
        <div style={{ color: 'var(--text-muted)', padding: '0.8rem' }}>
          Prijava: <strong>{filteredRegistrations.length}</strong> / {registrations.length}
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
          ❌ Greška pri učitavanju prijava
        </div>
      )}

      {filteredRegistrations.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p>Nema pronađenih prijava</p>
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
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Korisnik</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Događaj</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Vozilo</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600' }}>Akcija</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegistrations.map((reg) => (
                <tr key={reg.id} style={{ borderBottom: '1px solid #333', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(37, 37, 43, 0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '1rem' }}>
                    <strong>{reg.participantName || reg.participantEmail || 'Korisnik'}</strong>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {reg.eventName || 'Događaj'}<br />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      📅 {reg.eventDate ? new Date(reg.eventDate).toLocaleDateString('hr-HR') : '-'}
                    </span>
                  </td>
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
                    <select
                      value={selectedStatus[reg.id] || reg.status}
                      onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                      disabled={updatingId === reg.id}
                      style={{
                        padding: '0.5rem',
                        backgroundColor: '#25252b',
                        border: '1px solid #333',
                        borderRadius: '4px',
                        color: 'white',
                        cursor: updatingId === reg.id ? 'not-allowed' : 'pointer',
                        opacity: updatingId === reg.id ? 0.6 : 1
                      }}
                    >
                      {Object.entries(REGISTRATION_STATUSES).map(([key, value]) => (
                        <option key={value} value={value}>{REGISTRATION_STATUS_LABELS[value]}</option>
                      ))}
                    </select>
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
