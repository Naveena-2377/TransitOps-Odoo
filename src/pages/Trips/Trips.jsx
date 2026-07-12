import { useState } from 'react';
import { useTrips } from '../../hooks/useTrips';
import TripTable from '../../components/trip/TripTable';
import Modal from '../../components/common/Modal';
import TripForm from '../../components/trip/TripForm';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import * as tripService from '../../services/tripService';

export default function Trips() {
  const { trips, loading, refetch } = useTrips();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCreate = async (data) => {
    try {
      await tripService.createTrip(data);
      setIsFormOpen(false);
      refetch();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDispatch = async (trip) => {
    try {
      await tripService.dispatchTrip(trip.id);
      refetch();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleComplete = async (trip) => {
    await tripService.completeTrip(trip.id);
    refetch();
  };

  const handleCancel = async (trip) => {
    if (confirm('Cancel this trip?')) {
      await tripService.cancelTrip(trip.id);
      refetch();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Trips</h1>
        <Button onClick={() => setIsFormOpen(true)}>+ Create Trip</Button>
      </div>
      {loading ? <Loader /> : (
        <TripTable
          trips={trips}
          onDispatch={handleDispatch}
          onComplete={handleComplete}
          onCancel={handleCancel}
        />
      )}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Create Trip">
        {errorMsg && <p className="text-sm text-red-600 mb-3">{errorMsg}</p>}
        <TripForm onSubmit={handleCreate} onCancel={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
