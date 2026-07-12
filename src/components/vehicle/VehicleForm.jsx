import { useState } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';

const VEHICLE_TYPES = ['Truck', 'Van', 'Pickup', 'Bus', 'Trailer'];

export default function VehicleForm({ initialData = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    registration_number: initialData.registration_number || '',
    model: initialData.model || '',
    vehicle_type: initialData.vehicle_type || '',
    max_capacity: initialData.max_capacity || '',
    odometer: initialData.odometer || '',
    acquisition_cost: initialData.acquisition_cost || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Registration Number" name="registration_number" value={form.registration_number} onChange={handleChange} required />
      <Input label="Model" name="model" value={form.model} onChange={handleChange} required />
      <Select label="Vehicle Type" name="vehicle_type" value={form.vehicle_type} onChange={handleChange} options={VEHICLE_TYPES} required />
      <Input label="Max Capacity (kg)" type="number" name="max_capacity" value={form.max_capacity} onChange={handleChange} required />
      <Input label="Odometer (km)" type="number" name="odometer" value={form.odometer} onChange={handleChange} />
      <Input label="Acquisition Cost" type="number" name="acquisition_cost" value={form.acquisition_cost} onChange={handleChange} />
      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}

