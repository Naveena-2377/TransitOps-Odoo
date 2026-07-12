import { useState, useEffect } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";
import { getAvailableVehicles } from "../../services/vehicleService";
import { getAssignableDrivers } from "../../services/driverService";

export default function TripForm({ onSubmit, onCancel }) {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [form, setForm] = useState({
    source: "",
    destination: "",
    vehicle_id: "",
    driver_id: "",
    cargo_weight: "",
    planned_distance: "",
    revenue: "",
  });

  useEffect(() => {
    getAvailableVehicles().then(setVehicles);
    getAssignableDrivers().then(setDrivers);
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <Input
        label="Source"
        name="source"
        value={form.source}
        onChange={handleChange}
        required
      />

      <Input
        label="Destination"
        name="destination"
        value={form.destination}
        onChange={handleChange}
        required
      />

      <Select
        label="Vehicle"
        name="vehicle_id"
        value={form.vehicle_id}
        onChange={handleChange}
        options={vehicles.map((v) => ({
          value: v.id,
          label: `${v.registration_number} (${v.model})`,
        }))}
        required
      />

      <Select
        label="Driver"
        name="driver_id"
        value={form.driver_id}
        onChange={handleChange}
        options={drivers.map((d) => ({
          value: d.id,
          label: d.name,
        }))}
        required
      />

      <Input
        label="Cargo Weight (kg)"
        type="number"
        name="cargo_weight"
        value={form.cargo_weight}
        onChange={handleChange}
        required
      />

      <Input
        label="Planned Distance (km)"
        type="number"
        name="planned_distance"
        value={form.planned_distance}
        onChange={handleChange}
        required
      />

      <Input
        label="Expected Revenue (₹)"
        type="number"
        name="revenue"
        value={form.revenue}
        onChange={handleChange}
        required
      />

      <div className="flex justify-end gap-3 mt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          Create Trip
        </Button>
      </div>

    </form>
  );
}