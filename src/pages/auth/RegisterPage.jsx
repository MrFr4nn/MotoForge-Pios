import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Alert } from '../../components/ui';
import { eventsApi } from '../../api/events.api';
import styles from './auth.module.css';

const PERKS = [
  'Upravljaj vozilima i natjecateljskim klasama',
  'Prijavljuj se na dogadjaje jednim klikom',
  'Prati rezultate i ljestvice u realnom vremenu',
  'Postani organizator i kreiraj vlastita natjecanja',
];

function PasswordStrength({ password }) {
  const getScore = (pw) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };
  const score = getScore(password);
  if (!password) return null;
  const labels = ['', 'Slaba', 'Slaba', 'Dobra', 'Jaka'];
  const colors = ['', '#ff3333', '#ff3333', '#ffaa00', '#00cc66'];

  return (
    <div className={styles.strengthWrapper}>
      <div className={styles.strengthBars}>
        {[1,2,3,4].map(i => (
          <div key={i} className={styles.strengthBar}
            style={{ background: i <= score ? colors[score] : undefined }} />
        ))}
      </div>
      <span className={styles.strengthLabel} style={{ color: colors[score] }}>
        {labels[score]}
      </span>
    </div>
  );
}

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ total: 0, open: 0 });

  useEffect(() => {
    eventsApi.getAll({})
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : [];
        setStats({ total: list.length, open: list.filter(e => e.status === 'RegistrationOpen').length });
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const validate = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) return 'Unesite ime i prezime.';
    if (!form.email || !form.email.includes('@')) return 'Unesite valjanu email adresu.';
    if (form.password.length < 8) return 'Lozinka mora imati najmanje 8 znakova.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }
    setLoading(true);
    setError('');
    try {
      await register(form);
      navigate('/events', { replace: true });
    } catch (err) {
      const data = err.response?.data;
      if (Array.isArray(data)) setError(data.map(e => e.description).join(' '));
      else if (typeof data === 'string') setError(data);
      else setError('Registracija nije uspjela. Pokusajte ponovno.');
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
          <div className={styles.badge}>Novi racun</div>
          <h1 className={styles.heroTitle}>
            Priduzi se<br />
            <span className={styles.heroAccent}>stazi.</span>
          </h1>
          <p className={styles.heroSub}>
            Registracijom dobivaš pristup svim amaterskim motorsport
            natjecanjima na jednoj platformi.
          </p>
        </div>

        <ul className={styles.perks}>
          {PERKS.map(perk => (
            <li key={perk} className={styles.perk}>
              <span className={styles.perkDot} aria-hidden="true" />
              {perk}
            </li>
          ))}
        </ul>
      </div>

      {/* Right panel */}
      <div className={styles.formPanel}>
        <div className={styles.formContent}>

          {/* Gumb za povratak na Home */}
          <Link to="/" className={styles.homeLink}>
            ← Natrag na pocetnu
          </Link>

          <h2 className={styles.formTitle}>Registracija</h2>
          <p className={styles.formSub}>Svaki sampion je nekad bio rookie.</p>

          {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <div className={styles.row}>
                <Input id="firstName" name="firstName" label="Ime" placeholder="Ivan"
                  value={form.firstName} onChange={handleChange} autoComplete="given-name" autoFocus />
                <Input id="lastName" name="lastName" label="Prezime" placeholder="Horvat"
                  value={form.lastName} onChange={handleChange} autoComplete="family-name" />
              </div>
              <Input id="email" name="email" type="email" label="Email"
                placeholder="vozac@motoforge.com"
                value={form.email} onChange={handleChange} autoComplete="email" />
              <div>
                <Input id="password" name="password" type="password" label="Lozinka"
                  placeholder="Minimalno 8 znakova"
                  value={form.password} onChange={handleChange} autoComplete="new-password" />
                <PasswordStrength password={form.password} />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} className={styles.submitBtn}>
              Kreni na start
            </Button>
          </form>

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>ili</span>
            <span className={styles.dividerLine} />
          </div>

          <p className={styles.switchText}>
            Vec imas racun? <Link to="/login">Prijavi se</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
