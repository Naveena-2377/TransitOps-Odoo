import { useState } from 'react';
import { useDrivers } from '../../hooks/useDrivers';
import DriverTable from '../../components/driver/DriverTable';
import Modal from '../../components/common/Modal';
import DriverForm from '../../components/driver/DriverForm';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import * as driverService from '../../services/driverService';

export default function Drivers() {
  const { drivers, loading, refetch } = useDrivers();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleSubmit = async (data) => {
    if (editing) await driverService.updateDriver(editing.id, data);
    else await driverService.createDriver(data);
    setIsFormOpen(false);
    setEditing(null);
    refetch();
  };

  const handleDelete = async (driver) => {
    if (confirm(`Delete driver ${driver.name}?`)) {
      await driverService.deleteDriver(driver.id);
      refetch();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Drivers</h1>
        <Button onClick={() => { setEditing(null); setIsFormOpen(true); }}>+ Add Driver</Button>
      </div>
      {loading ? <Loader /> : (
        <DriverTable
          drivers={drivers}
          onEdit={(d) => { setEditing(d); setIsFormOpen(true); }}
          onDelete={handleDelete}
        />
      )}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={editing ? 'Edit Driver' : 'Add Driver'}>
        <DriverForm initialData={editing || {}} onSubmit={handleSubmit} onCancel={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
