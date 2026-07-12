import { useState } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';

const VEHICLE_TYPES = ['Truck', 'Van', 'Pickup', 'Bus', 'Trailer'];

export default function VehicleForm({ initialData = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    registration_number: initialData.registration_number || '',
    name: initialData.name || '',
    type: initialData.type || '',
    max_load_capacity: initialData.max_load_capacity || '',
    odometer: initialData.odometer || '',
    acquisition_cost: initialData.acquisition_cost || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Registration Number" name="registration_number" value={form.registration_number} onChange={handleChange} required />
      <Input label="Name / Model" name="name" value={form.name} onChange={handleChange} required />
      <Select label="Type" name="type" value={form.type} onChange={handleChange} options={VEHICLE_TYPES} required />
      <Input label="Max Load Capacity (kg)" type="number" name="max_load_capacity" value={form.max_load_capacity} onChange={handleChange} required />
      <Input label="Odometer (km)" type="number" name="odometer" value={form.odometer} onChange={handleChange} />
      <Input label="Acquisition Cost" type="number" name="acquisition_cost" value={form.acquisition_cost} onChange={handleChange} />
      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
