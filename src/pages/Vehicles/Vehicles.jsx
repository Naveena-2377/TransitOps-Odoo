import { useState } from 'react';
import { useVehicles } from '../../hooks/useVehicles';
import VehicleTable from '../../components/vehicle/VehicleTable';
import Modal from '../../components/common/Modal';
import VehicleForm from '../../components/vehicle/VehicleForm';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import * as vehicleService from '../../services/vehicleService';

export default function Vehicles() {
  const { vehicles, loading, refetch } = useVehicles();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleSubmit = async (data) => {
    if (editing) await vehicleService.updateVehicle(editing.id, data);
    else await vehicleService.createVehicle(data);
    setIsFormOpen(false);
    setEditing(null);
    refetch();
  };

  const handleDelete = async (vehicle) => {
    if (confirm(`Delete vehicle ${vehicle.registration_number}?`)) {
      await vehicleService.deleteVehicle(vehicle.id);
      refetch();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Vehicles</h1>
        <Button onClick={() => { setEditing(null); setIsFormOpen(true); }}>+ Add Vehicle</Button>
      </div>
      {loading ? <Loader /> : (
        <VehicleTable
          vehicles={vehicles}
          onEdit={(v) => { setEditing(v); setIsFormOpen(true); }}
          onDelete={handleDelete}
        />
      )}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editing ? 'Edit Vehicle' : 'Add Vehicle'}>
        <VehicleForm initialData={editing || {}} onSubmit={handleSubmit} onCancel={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
