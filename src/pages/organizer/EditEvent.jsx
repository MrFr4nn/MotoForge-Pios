import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventsAPI } from '../../api/endpoints/events.api';
import { COMPETITION_TYPES, VEHICLE_TYPES, VEHICLE_TYPE_LABELS } from '../../config/constants';
import { useNotification } from '../../hooks/useNotification';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function EditEvent() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const { success, error: notifyError } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    competitionType: 'Drifting',
    location: '',
    date: '',
    maxCapacity: '',
    registrationStart: '',
    registrationEnd: '',
    eligibleVehicleTypes: []
  });

  // Fetch event details on mount
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventsAPI.getById(eventId);
        const event = response.data;
        
        const formatDateTime = (dateStr) => {
          const date = new Date(dateStr);
          return date.toISOString().slice(0, 16);
        };

        setFormData({
          name: event.name || '',
          competitionType: event.competitionType || 'Drifting',
          location: event.location || '',
          date: formatDateTime(event.date),
          maxCapacity: event.maxCapacity || '',
          registrationStart: formatDateTime(event.registrationStart),
          registrationEnd: formatDateTime(event.registrationEnd),
          eligibleVehicleTypes: event.eligibleVehicleTypes || []
        });
      } catch (err) {
        setError('Greška pri učitavanju događaja');
        notifyError('Greška pri učitavanju događaja');
      } finally {
        setIsFetching(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleVehicleTypeToggle = (typeCode) => {
    setFormData(prev => ({
      ...prev,
      eligibleVehicleTypes: prev.eligibleVehicleTypes.includes(typeCode)
        ? prev.eligibleVehicleTypes.filter(t => t !== typeCode)
        : [...prev.eligibleVehicleTypes, typeCode]
    }));
  };

  const validateForm = () => {
    const errors = [];
    if (!formData.name.trim()) errors.push('Naziv je obavezan');
    if (!formData.location.trim()) errors.push('Lokacija je obavezna');
    if (!formData.date) errors.push('Datum je obavezan');
    if (!formData.maxCapacity || formData.maxCapacity < 1) errors.push('Kapacitet mora biti veći od 0');
    if (!formData.registrationStart) errors.push('Početak registracije je obavezan');
    if (!formData.registrationEnd) errors.push('Kraj registracije je obavezan');
    if (new Date(formData.registrationStart) >= new Date(formData.registrationEnd)) 
      errors.push('Kraj registracije mora biti nakon početka');
    if (new Date(formData.registrationEnd) >= new Date(formData.date)) 
      errors.push('Registracija mora završiti prije datuma događaja');
    if (formData.eligibleVehicleTypes.length === 0) errors.push('Odaberite bar jedan tip vozila');
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(validationErrors.join('\n'));
      return;
    }

    setIsLoading(true);
    try {
      const eventPayload = {
        name: formData.name,
        competitionType: formData.competitionType,
        location: formData.location,
        date: new Date(formData.date).toISOString(),
        maxCapacity: parseInt(formData.maxCapacity),
        registrationStart: new Date(formData.registrationStart).toISOString(),
        registrationEnd: new Date(formData.registrationEnd).toISOString(),
        eligibleVehicleTypes: formData.eligibleVehicleTypes
      };

      await eventsAPI.update(eventId, eventPayload);
      success('Događaj je uspješno ažuriran!');
      navigate('/organizer/dashboard');
    } catch (err) {
      notifyError(err.response?.data?.message || 'Greška pri ažuriranju događaja');
      setError(err.response?.data?.message || 'Greška pri ažuriranju događaja');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) return <LoadingSpinner />;

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Uredi Događaj ✏️</h1>
      
      <div className="glass-card" style={{ padding: '2rem', maxWidth: '700px' }}>
        {error && (
          <div style={{
            padding: '1rem',
            marginBottom: '1.5rem',
            backgroundColor: 'rgba(230, 57, 70, 0.1)',
            color: '#E6393A',
            borderRadius: '6px',
            fontSize: '0.9rem',
            whiteSpace: 'pre-wrap',
            border: '1px solid #E6393A'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Naziv Događaja *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="npr. Balkan Drift Championship"
              style={{
                width: '100%',
                padding: '0.8rem',
                backgroundColor: '#25252b',
                border: '1px solid #333',
                borderRadius: '6px',
                color: 'white'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Tip Natjecanja *</label>
            <select
              name="competitionType"
              value={formData.competitionType}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.8rem',
                backgroundColor: '#25252b',
                border: '1px solid #333',
                borderRadius: '6px',
                color: 'white'
              }}
            >
              {COMPETITION_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Lokacija *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="npr. Split, HR"
              style={{
                width: '100%',
                padding: '0.8rem',
                backgroundColor: '#25252b',
                border: '1px solid #333',
                borderRadius: '6px',
                color: 'white'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Datum Događaja *</label>
              <input
                type="datetime-local"
                name="date"
                value={formData.date}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  backgroundColor: '#25252b',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: 'white'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Max Kapacitet *</label>
              <input
                type="number"
                name="maxCapacity"
                value={formData.maxCapacity}
                onChange={handleChange}
                placeholder="100"
                min="1"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  backgroundColor: '#25252b',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: 'white'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Početak Registracije *</label>
              <input
                type="datetime-local"
                name="registrationStart"
                value={formData.registrationStart}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  backgroundColor: '#25252b',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: 'white'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Kraj Registracije *</label>
              <input
                type="datetime-local"
                name="registrationEnd"
                value={formData.registrationEnd}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  backgroundColor: '#25252b',
                  border: '1px solid #333',
                  borderRadius: '6px',
                  color: 'white'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '500' }}>Dozvoljeni Tipovi Vozila * ({formData.eligibleVehicleTypes.length} odabrano)</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
              {Object.entries(VEHICLE_TYPES).map(([label, code]) => (
                <label key={code} style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem',
                  backgroundColor: '#25252b',
                  border: formData.eligibleVehicleTypes.includes(code) ? '2px solid var(--primary)' : '1px solid #333',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}>
                  <input
                    type="checkbox"
                    checked={formData.eligibleVehicleTypes.includes(code)}
                    onChange={() => handleVehicleTypeToggle(code)}
                    style={{ marginRight: '0.5rem', cursor: 'pointer' }}
                  />
                  <span>{VEHICLE_TYPE_LABELS[code]}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary" 
              style={{ padding: '0.8rem', opacity: isLoading ? 0.6 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
            >
              {isLoading ? '⏳ Spremi...' : '✅ Spremi Promjene'}
            </button>
            <button 
              type="button" 
              className="btn-secondary" 
              style={{ padding: '0.8rem' }} 
              onClick={() => navigate('/organizer/dashboard')}
            >
              ❌ Odustani
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
