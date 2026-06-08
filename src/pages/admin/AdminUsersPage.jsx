import { useState, useEffect } from 'react';
import { adminApi } from '../../api/index';
import { Alert, Spinner, EmptyState, Button, ConfirmDialog } from '../../components/ui';
import styles from './AdminUsersPage.module.css';

const ROLES = ['Admin', 'Organizer', 'Participant'];
const ROLE_COLORS = { Admin: 'roleAdmin', Organizer: 'roleOrganizer', Participant: 'roleParticipant' };

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [roleTarget, setRoleTarget] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [processing, setProcessing] = useState(false);
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await adminApi.getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch { setError('Greška pri učitavanju korisnika.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setProcessing(true);
    try {
      await adminApi.deleteUser(deleteTarget.id);
      setUsers(u => u.filter(x => x.id !== deleteTarget.id));
      setSuccess(`Korisnik ${deleteTarget.email} je obrisan.`);
    } catch { setError('Brisanje nije uspjelo.'); }
    finally { setProcessing(false); setDeleteTarget(null); }
  };

  const handleRoleChange = async () => {
    if (!roleTarget || !newRole) return;
    setProcessing(true);
    try {
      await adminApi.changeRole({ email: roleTarget.email, role: newRole });
      setUsers(u => u.map(x => x.id === roleTarget.id ? { ...x, role: newRole } : x));
      setSuccess(`Rola korisnika ${roleTarget.email} promijenjena u ${newRole}.`);
    } catch { setError('Promjena role nije uspjela.'); }
    finally { setProcessing(false); setRoleTarget(null); setNewRole(''); }
  };

  const filtered = users.filter(u =>
    !search || u.email?.toLowerCase().includes(search.toLowerCase()) ||
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={!!deleteTarget}
        title="Obriši korisnika"
        message={deleteTarget ? `Jesi li siguran da želiš obrisati korisnika ${deleteTarget.email}?` : ''}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel="Obriši"
        danger
      />

      {roleTarget && (
        <div className={styles.roleDialog}>
          <div className={styles.roleDialogBox}>
            <h3 className={styles.roleDialogTitle}>Promijeni rolu</h3>
            <p className={styles.roleDialogSub}>{roleTarget.email}</p>
            <div className={styles.roleOptions}>
              {ROLES.map(r => (
                <button
                  key={r}
                  className={`${styles.roleOption} ${newRole === r ? styles.roleOptionActive : ''}`}
                  onClick={() => setNewRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className={styles.roleDialogActions}>
              <Button variant="ghost" onClick={() => { setRoleTarget(null); setNewRole(''); }}>Odustani</Button>
              <Button variant="primary" loading={processing} disabled={!newRole} onClick={handleRoleChange}>Potvrdi</Button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Korisnici</h1>
          <p className={styles.pageSubtitle}>{users.length} registriranih korisnika</p>
        </div>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}

      <input
        className={styles.searchInput}
        type="text"
        placeholder="Pretraži korisnike..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading ? <Spinner size="lg" center /> : filtered.length === 0 ? (
        <EmptyState icon="◐" title="Nema korisnika" message="Nema korisnika koji odgovaraju pretrazi." />
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span>Korisnik</span>
            <span>Email</span>
            <span>Rola</span>
            <span>Datum registracije</span>
            <span>Akcije</span>
          </div>
          {filtered.map(user => (
            <div key={user.id} className={styles.tableRow}>
              <span className={styles.userName}>{user.firstName} {user.lastName}</span>
              <span className={styles.userEmail}>{user.email}</span>
              <span className={`${styles.userRole} ${styles[ROLE_COLORS[user.role] || 'roleParticipant']}`}>
                {user.role || 'Participant'}
              </span>
              <span className={styles.userDate}>
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString('hr') : '—'}
              </span>
              <div className={styles.rowActions}>
                <Button size="sm" variant="secondary" onClick={() => { setRoleTarget(user); setNewRole(user.role || ''); }}>
                  Rola
                </Button>
                <Button size="sm" variant="danger" onClick={() => setDeleteTarget(user)}>
                  Obriši
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
