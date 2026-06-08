// src/pages/admin/UserManagement.jsx
import { useFetch } from '../../hooks/useFetch';
import { adminAPI } from '../../api/endpoints/admin.api';
import { useNotification } from '../../hooks/useNotification';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function UserManagement() {
  const { data: users, isLoading, refetch } = useFetch(() => adminAPI.getUsers(), []);
  const { success, error: notifyError } = useNotification();

  const handleChangeRole = async (email, newRole) => {
    try {
      await adminAPI.changeRole({ email, role: newRole });
      success(`Uloga za ${email} promijenjena u ${newRole}`);
      refetch();
    } catch (err) {
      notifyError("Greška pri promjeni uloge.");
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ marginBottom: '2rem' }}>UPRAVLJANJE <span style={{ color: 'var(--primary)' }}>KORISNICIMA</span></h1>
      <div className="glass-card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #333', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem' }}>IME I PREZIME</th>
              <th style={{ padding: '1rem' }}>EMAIL</th>
              <th style={{ padding: '1rem' }}>TRENUTNA ULOGA</th>
              <th style={{ padding: '1rem' }}>AKCIJA</th>
            </tr>
          </thead>
          <tbody>
            {users?.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid #222' }}>
                <td style={{ padding: '1rem' }}>{u.firstName} {u.lastName}</td>
                <td style={{ padding: '1rem' }}>{u.email}</td>
                <td style={{ padding: '1rem' }}>
                  <span className="badge" style={{ background: u.role === 'ADMIN' ? 'var(--primary)' : '#444' }}>
                    {u.role}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <select 
                    onChange={(e) => handleChangeRole(u.email, e.target.value)}
                    style={{ background: '#111', color: 'white', padding: '0.5rem', border: '1px solid #333' }}
                    defaultValue=""
                  >
                    <option value="" disabled>Promijeni ulogu...</option>
                    <option value="ADMIN">ADMIN</option>
                    <option value="ORGANIZER">ORGANIZER</option>
                    <option value="PARTICIPANT">PARTICIPANT</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}