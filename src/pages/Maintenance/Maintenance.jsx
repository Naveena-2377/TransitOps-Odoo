import { useState } from 'react';
import { useMaintenance } from '../../hooks/useMaintenance';
import MaintenanceTable from '../../components/maintenance/MaintenanceTable';
import Modal from '../../components/common/Modal';
import MaintenanceForm from '../../components/maintenance/MaintenanceForm';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import * as maintenanceService from '../../services/maintenanceService';

export default function Maintenance() {
  const { records, loading, refetch } = useMaintenance();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCreate = async (data) => {
    await maintenanceService.createMaintenanceRecord(data);
    setIsFormOpen(false);
    refetch();
  };

  const handleClose = async (record) => {
    await maintenanceService.closeMaintenanceRecord(record.id);
    refetch();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Maintenance</h1>
        <Button onClick={() => setIsFormOpen(true)}>+ Log Maintenance</Button>
      </div>
      {loading ? <Loader /> : (
        <MaintenanceTable records={records} onClose={handleClose} />
      )}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Log Maintenance">
        <MaintenanceForm onSubmit={handleCreate} onCancel={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
