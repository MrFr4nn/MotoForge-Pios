// src/pages/organizer/EventRegistrations.jsx
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { registrationsAPI } from '../../api/endpoints/registrations.api';
import { useNotification } from '../../hooks/useNotification';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function EventRegistrations() {
  const { eventId } = useParams();
  const { data: regs, isLoading, refetch } = useFetch(() => registrationsAPI.getByEvent(eventId), [eventId]);
  const { success, error } = useNotification();

  const handleStatus = async (regId, status) => {
    try {
      // status: 'APPROVED' ili 'REJECTED'
      await registrationsAPI.updateStatus(regId, { status });
      success(`Prijava ${status === 'APPROVED' ? 'odobrena' : 'odbijena'}.`);
      refetch();
    } catch (err) {
      error("Greška pri ažuriranju statusa.");
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1>UPRAVLJANJE <span style={{ color: 'var(--primary)' }}>PRIJAVAMA</span></h1>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
        {regs?.length === 0 ? <p>Nema novih prijava za ovaj događaj.</p> : 
          regs?.map(r => (
          <div key={r.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: 0 }}>{r.participantName}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Vozilo: {r.vehicleName} | Klasa: {r.competitionClassName}</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={() => handleStatus(r.id, 'APPROVED')} className="btn-primary" style={{ background: '#2e7d32', border: 'none' }}>ODOBRI</button>
              <button onClick={() => handleStatus(r.id, 'REJECTED')} className="btn-secondary">ODBIJ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}