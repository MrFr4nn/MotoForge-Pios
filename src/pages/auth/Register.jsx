import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { success } = useNotification();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'Unesite ime';
    if (!formData.lastName.trim()) newErrors.lastName = 'Unesite prezime';
    
    if (!formData.email.trim()) newErrors.email = 'Unesite email adresu';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Unesite važeću email adresu';
    }
    
    if (!formData.password) newErrors.password = 'Unesite lozinku';
    else if (formData.password.length < 8) {
      newErrors.password = 'Lozinka mora biti najmanje 8 znakova';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Potvrdite lozinku';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Lozinke se ne podudaraju';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      });

      if (res.success) {
        success('Račun je uspješno kreiran! Molimo prijavite se.');
        setTimeout(() => navigate('/login', { replace: true }), 1500);
      }
    } catch (err) {
      setErrors({ submit: 'Greška pri registraciji. Pokušajte ponovno.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">MOTO<span>FORGE</span></h1>
          <p className="auth-subtitle">Pridruži se motorsport zajednici</p>
        </div>

        {errors.submit && <div className="auth-error">{errors.submit}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="auth-form-group">
              <label htmlFor="firstName" className="auth-label">Ime</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="npr. Ivan"
                disabled={isSubmitting}
                className={`auth-input ${errors.firstName ? 'error' : ''}`}
              />
              {errors.firstName && <span style={{ color: '#E63946', fontSize: '0.8rem' }}>{errors.firstName}</span>}
            </div>
            <div className="auth-form-group">
              <label htmlFor="lastName" className="auth-label">Prezime</label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="npr. Horvat"
                disabled={isSubmitting}
                className={`auth-input ${errors.lastName ? 'error' : ''}`}
              />
              {errors.lastName && <span style={{ color: '#E63946', fontSize: '0.8rem' }}>{errors.lastName}</span>}
            </div>
          </div>

          <div className="auth-form-group">
            <label htmlFor="email" className="auth-label">Email adresa</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="vas@example.com"
              disabled={isSubmitting}
              className={`auth-input ${errors.email ? 'error' : ''}`}
            />
            {errors.email && <span style={{ color: '#E63946', fontSize: '0.8rem' }}>{errors.email}</span>}
          </div>

          <div className="auth-form-group">
            <label htmlFor="password" className="auth-label">Lozinka</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              disabled={isSubmitting}
              className={`auth-input ${errors.password ? 'error' : ''}`}
            />
            {errors.password ? (
              <span style={{ color: '#E63946', fontSize: '0.8rem' }}>{errors.password}</span>
            ) : (
              <span style={{ color: '#A0A0A5', fontSize: '0.8rem' }}>Najmanje 8 znakova</span>
            )}
          </div>

          <div className="auth-form-group">
            <label htmlFor="confirmPassword" className="auth-label">Potvrdi lozinku</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="••••••••"
              disabled={isSubmitting}
              className={`auth-input ${errors.confirmPassword ? 'error' : ''}`}
            />
            {errors.confirmPassword && <span style={{ color: '#E63946', fontSize: '0.8rem' }}>{errors.confirmPassword}</span>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-button"
          >
            {isSubmitting ? 'Učitavanje...' : 'Registriraj se'}
          </button>
        </form>

        <div className="auth-footer">
          <p className="auth-text">
            Već imaš račun?{' '}
            <Link to="/login" className="auth-link">
              Prijavi se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}