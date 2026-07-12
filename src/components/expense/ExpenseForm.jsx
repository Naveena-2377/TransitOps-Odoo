import { useState, useEffect } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { getVehicles } from '../../services/vehicleService';

export default function ExpenseForm({ onSubmit, onCancel }) {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle_id: '', type: '', cost: '', date: '' });

  useEffect(() => { getVehicles().then(setVehicles); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit}>
      <Select label="Vehicle" name="vehicle_id" value={form.vehicle_id} onChange={handleChange}
        options={vehicles.map((v) => ({ value: v.id, label: v.registration_number }))} required />
      <Select label="Expense Type" name="type" value={form.type} onChange={handleChange} options={['Toll', 'Parking', 'Fine', 'Other']} required />
      <Input label="Cost" type="number" name="cost" value={form.cost} onChange={handleChange} required />
      <Input label="Date" type="date" name="date" value={form.date} onChange={handleChange} required />
      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Add Expense</Button>
      </div>
    </form>
  );
}
