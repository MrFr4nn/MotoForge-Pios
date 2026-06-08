import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Alert, ConfirmDialog } from '../../components/ui';
import styles from './ProfilePage.module.css';

const ROLE_LABELS = {
  Admin: 'Administrator',
  Organizer: 'Organizator',
  Participant: 'Sudionik',
};

export default function ProfilePage() {
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      navigate('/login');
    } catch {
      setError('Brisanje racuna nije uspjelo. Pokusaj ponovo.');
      setDeleting(false);
    }
    setShowDeleteDialog(false);
  };

  if (!user) return null;

  const roleLabel = ROLE_LABELS[user.role] || user.role;

  return (
    <div className={styles.root}>
      <ConfirmDialog
        open={showDeleteDialog}
        title="Obrisi racun"
        message="Jesi li siguran da zelis trajno obrisati svoj racun? Svi tvoji podaci, vozila i prijave bit ce obrisani. Ova radnja se ne moze ponistiti."
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteDialog(false)}
        confirmLabel="Trajno obrisi racun"
        danger
      />

      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Moj profil</h1>
        <p className={styles.pageSubtitle}>Upravljaj svojim racunom</p>
      </div>

      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

      <div className={styles.grid}>
        <div className={styles.profileCard}>
          <div className={styles.avatarLarge}>
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
          <div className={styles.profileInfo}>
            <h2 className={styles.profileName}>{user.firstName} {user.lastName}</h2>
            <p className={styles.profileEmail}>{user.email}</p>
            <span className={styles.profileRole}>{roleLabel}</span>
          </div>
        </div>

        <div className={styles.infoCard}>
          <h3 className={styles.cardTitle}>Podaci racuna</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Ime</span>
              <span className={styles.infoValue}>{user.firstName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Prezime</span>
              <span className={styles.infoValue}>{user.lastName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{user.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Rola</span>
              <span className={styles.infoValue}>{roleLabel}</span>
            </div>
          </div>
        </div>

        <div className={styles.dangerCard}>
          <h3 className={styles.dangerTitle}>Opasna zona</h3>
          <p className={styles.dangerDesc}>
            Brisanjem racuna trajno ces ukloniti sve svoje podatke,
            ukljucujuci vozila i prijave na natjecanja.
            Ova radnja je nepovratna.
          </p>
          <Button
            variant="danger"
            onClick={() => setShowDeleteDialog(true)}
            loading={deleting}
          >
            Obrisi racun
          </Button>
        </div>
      </div>
    </div>
  );
}
