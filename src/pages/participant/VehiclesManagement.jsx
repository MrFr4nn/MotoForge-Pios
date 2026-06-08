// src/pages/participant/VehiclesManagement.jsx
import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { vehiclesAPI } from '../../api/endpoints/vehicles.api';
import { useNotification } from '../../hooks/useNotification';
import { VEHICLE_TYPE_LABELS } from '../../config/constants';

export default function VehiclesManagement() {
  const { data: vehicles, refetch, isLoading } = useFetch(() => vehiclesAPI.getMy(), []);
  const { success, error } = useNotification();
  const [form, setForm] = useState({ make: '', model: '', year: 2024, engineDisplacement: 1600, type: 0 });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await vehiclesAPI.create(form);
      success("Vozilo dodano!");
      refetch();
    } catch (err) { error("Greška pri spremanju vozila."); }
  };

  const handleDelete = async (id) => {
    if(window.confirm("Obrisati vozilo?")) {
      await vehiclesAPI.delete(id);
      refetch();
    }
  };

  return (
    <div style={{ padding: '2rem 5%' }}>
      <h1>GARAŽA 🏎️</h1>
      <form className="glass-card" onSubmit={handleAdd} style={{ display: 'grid', gap: '1rem', margin: '2rem 0' }}>
        <input placeholder="Marka" onChange={e => setForm({...form, make: e.target.value})} required />
        <input placeholder="Model" onChange={e => setForm({...form, model: e.target.value})} required />
        <input type="number" placeholder="Godina" onChange={e => setForm({...form, year: parseInt(e.target.value)})} />
        <input type="number" placeholder="Ccm" onChange={e => setForm({...form, engineDisplacement: parseInt(e.target.value)})} />
        <select onChange={e => setForm({...form, type: parseInt(e.target.value)})}>
          {Object.entries(VEHICLE_TYPE_LABELS).map(([val, label]) => <option key={val} value={val}>{label}</option>)}
        </select>
        <button className="btn-primary" type="submit">DODAJ VOZILO</button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {vehicles?.map(v => (
          <div key={v.id} className="glass-card">
            <h3>{v.make} {v.model}</h3>
            <p>{v.year} | {v.engineDisplacement}cc</p>
            <button onClick={() => handleDelete(v.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Obriši</button>
          </div>
        ))}
      </div>
    </div>
  );
}