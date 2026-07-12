import { useState } from 'react';
import { useFuelExpenses } from '../../hooks/useFuelExpenses';
import FuelLogTable from '../../components/expense/FuelLogTable';
import ExpenseTable from '../../components/expense/ExpenseTable';
import FuelLogForm from '../../components/expense/FuelLogForm';
import ExpenseForm from '../../components/expense/ExpenseForm';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import * as fuelService from '../../services/fuelService';
import * as expenseService from '../../services/expenseService';

export default function FuelExpenses() {
  const { fuelLogs, expenses, loading, refetch } = useFuelExpenses();
  const [activeTab, setActiveTab] = useState('fuel');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFuelSubmit = async (data) => {
    await fuelService.createFuelLog(data);
    setIsFormOpen(false);
    refetch();
  };

  const handleExpenseSubmit = async (data) => {
    await expenseService.createExpense(data);
    setIsFormOpen(false);
    refetch();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Fuel & Expenses</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          + Add {activeTab === 'fuel' ? 'Fuel Log' : 'Expense'}
        </Button>
      </div>

      <div className="flex gap-4 mb-4 border-b">
        <button
          className={`pb-2 px-1 text-sm font-medium ${activeTab === 'fuel' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('fuel')}
        >
          Fuel Logs
        </button>
        <button
          className={`pb-2 px-1 text-sm font-medium ${activeTab === 'expenses' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('expenses')}
        >
          Expenses
        </button>
      </div>

      {loading ? <Loader /> : (
        activeTab === 'fuel' ? <FuelLogTable logs={fuelLogs} /> : <ExpenseTable expenses={expenses} />
      )}

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={activeTab === 'fuel' ? 'Add Fuel Log' : 'Add Expense'}>
        {activeTab === 'fuel'
          ? <FuelLogForm onSubmit={handleFuelSubmit} onCancel={() => setIsFormOpen(false)} />
          : <ExpenseForm onSubmit={handleExpenseSubmit} onCancel={() => setIsFormOpen(false)} />}
      </Modal>
    </div>
  );
}
