import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Alert } from '../../components/ui';
import { eventsApi } from '../../api/events.api';
import styles from './auth.module.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ total: 0, open: 0 });

  const from = location.state?.from?.pathname || '/events';

  // Dohvati dinamicke statistike
  useEffect(() => {
    eventsApi.getAll({})
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : [];
        setStats({
          total: list.length,
          open: list.filter(e => e.status === 'RegistrationOpen').length,
        });
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Unesite email i lozinku.'); return; }
    setLoading(true);
    setError('');
    try {
      await login({ email: form.email, password: form.password });
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data;
      setError(typeof msg === 'string' ? msg : 'Pogresan email ili lozinka.');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.root}>
      {/* Left panel */}
      <div className={styles.panel}>
        <div className={styles.gridOverlay} aria-hidden="true" />

        <div className={styles.logo}>
          <div className={styles.logoMark} />
          MotoForge
        </div>

        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            Motorsport.<br />
            <span className={styles.heroAccent}>Organized.</span>
          </h1>
          <p className={styles.heroSub}>
            Centralna platforma za amaterska motorsport natjecanja.
            Prijavi se, upravljaj vozilima, osvoji pobjedu.
          </p>
        </div>

        {/* Dinamicke statistike */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNum}>{stats.total}</div>
            <div className={styles.statLabel}>Dogadjaja</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNum}>{stats.open}</div>
            <div className={styles.statLabel}>Otvorenih prijava</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNum}>8</div>
            <div className={styles.statLabel}>Vrsta vozila</div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className={styles.formPanel}>
        <div className={styles.formContent}>

          {/* Gumb za povratak na Home */}
          <Link to="/" className={styles.homeLink}>
            ← Natrag na pocetnu
          </Link>

          <h2 className={styles.formTitle}>Prijava</h2>
          <p className={styles.formSub}>Dobrodosli natrag u garazu.</p>

          {error && (
            <Alert type="error" onClose={() => setError('')}>{error}</Alert>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <Input
                id="email" name="email" type="email" label="Email"
                placeholder="vozac@motoforge.com"
                value={form.email} onChange={handleChange}
                autoComplete="email" autoFocus
              />
              <Input
                id="password" name="password" type="password" label="Lozinka"
                placeholder="••••••••"
                value={form.password} onChange={handleChange}
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} className={styles.submitBtn}>
              Udi u garazu
            </Button>
          </form>

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>ili</span>
            <span className={styles.dividerLine} />
          </div>

          <p className={styles.switchText}>
            Novi vozac? <Link to="/register">Registriraj se</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
