// src/pages/guest/EventDetail.jsx
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { eventsAPI } from '../../api/endpoints/events.api';
import { competitionsAPI } from '../../api/endpoints/competitions.api';
import { vehiclesAPI } from '../../api/endpoints/vehicles.api';
import { registrationsAPI } from '../../api/endpoints/registrations.api';
import { useState } from 'react';
import { useNotification } from '../../hooks/useNotification';

export default function EventDetail() {
  const { eventId } = useParams();
  const { success, error } = useNotification();
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedClass, setSelectedClass] = useState('');

  const { data: event } = useFetch(() => eventsAPI.getById(eventId), [eventId]);
  const { data: classes } = useFetch(() => competitionsAPI.getByEvent(eventId), [eventId]);
  const { data: myVehicles } = useFetch(() => vehiclesAPI.getMy(), []);

  const handleRegister = async () => {
    if (!selectedVehicle || !selectedClass) return error("Odaberite vozilo i klasu!");
    try {
      await registrationsAPI.create({
        eventId: eventId,
        competitionClassId: selectedClass,
        vehicleId: selectedVehicle
      });
      success("Uspješna prijava na utrku!");
    } catch (err) { error(err.response?.data?.message || "Greška pri prijavi."); }
  };

  return (
    <div style={{ padding: '2rem 5%' }}>
      <div className="glass-card">
        <h1>{event?.name}</h1>
        <p>📍 {event?.location} | 📅 {new Date(event?.date).toLocaleDateString()}</p>
        
        <div style={{ marginTop: '2rem' }}>
          <h3>PRIJAVA NA UTRKU</h3>
          <label>Odaberi vozilo:</label>
          <select onChange={e => setSelectedVehicle(e.target.value)}>
            <option value="">---</option>
            {myVehicles?.map(v => <option key={v.id} value={v.id}>{v.make} {v.model}</option>)}
          </select>

          <label>Odaberi klasu:</label>
          <select onChange={e => setSelectedClass(e.target.value)}>
            <option value="">---</option>
            {classes?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <button className="btn-primary" onClick={handleRegister} style={{ marginTop: '1rem' }}>POTVRDI PRIJAVU</button>
        </div>
      </div>
    </div>
  );
}