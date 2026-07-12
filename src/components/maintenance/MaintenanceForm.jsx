import { useState, useEffect } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import { getVehicles } from '../../services/vehicleService';

export default function MaintenanceForm({ onSubmit, onCancel }) {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicle_id: '', issue_type: '', description: '', priority: 'Medium', date: '', cost: '' });

  useEffect(() => { getVehicles().then(setVehicles); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit}>
      <Select
        label="Vehicle"
        name="vehicle_id"
        value={form.vehicle_id}
        onChange={handleChange}
        options={vehicles.map((v) => ({ value: v.id, label: v.registration_number }))}
        required
      />
      <Input label="Issue Type" name="issue_type" value={form.issue_type} onChange={handleChange} required />
      <Input label="Description" name="description" value={form.description} onChange={handleChange} />
      <Select label="Priority" name="priority" value={form.priority} onChange={handleChange} options={['Low', 'Medium', 'High']} />
      <Input label="Date" type="date" name="date" value={form.date} onChange={handleChange} required />
      <Input label="Estimated Cost" type="number" name="cost" value={form.cost} onChange={handleChange} />
      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Log Maintenance</Button>
      </div>
    </form>
  );
}
