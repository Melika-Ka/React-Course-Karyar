import { useState } from 'react';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import '../App.css';

export default function ExpensesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  function handleOpenModal() {
    setEditingTransaction(null);
    setIsModalOpen(true);
  }

  function handleEditTransaction(transaction) {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingTransaction(null);
  }

  return (
    <div className="expense-page" lang="fa" dir="rtl">
      <div className="expense-panel">
        <TransactionTable
          onAddTransaction={handleOpenModal}
          onEditTransaction={handleEditTransaction}
        />
      </div>

      {isModalOpen && (
        <TransactionModal
          transaction={editingTransaction}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
