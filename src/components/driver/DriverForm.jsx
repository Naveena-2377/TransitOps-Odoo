import { useState } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';

const LICENSE_CATEGORIES = ['LMV', 'HMV', 'MCWG', 'Transport'];

export default function DriverForm({ initialData = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: initialData.name || '',
    license_number: initialData.license_number || '',
    license_category: initialData.license_category || '',
    license_expiry_date: initialData.license_expiry_date || '',
    contact_number: initialData.contact_number || '',
    safety_score: initialData.safety_score || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
      <Input label="License Number" name="license_number" value={form.license_number} onChange={handleChange} required />
      <Select label="License Category" name="license_category" value={form.license_category} onChange={handleChange} options={LICENSE_CATEGORIES} required />
      <Input label="License Expiry Date" type="date" name="license_expiry_date" value={form.license_expiry_date} onChange={handleChange} required />
      <Input label="Contact Number" name="contact_number" value={form.contact_number} onChange={handleChange} />
      <Input label="Safety Score" type="number" name="safety_score" value={form.safety_score} onChange={handleChange} />
      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
