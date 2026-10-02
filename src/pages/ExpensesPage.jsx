import { useState, useEffect } from 'react';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import '../App.css';
const STORAGE_KEY = 'expenseTrackerData';

function loadTransactions() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return [];
    }

    const parsedData = JSON.parse(savedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch {
    return [];
  }
}
export default function ExpensesPage() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error('ذخیرهٔ تراکنش‌ها انجام نشد:', error);
    }
  }, [transactions]);
  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  function handleAddTransaction(transactionData) {
    const newTransaction = {
      ...transactionData,
      id: crypto.randomUUID(),
    };

    setTransactions((previousTransactions) => [
      newTransaction,
      ...previousTransactions,
    ]);
  }

  return (
    <div className="expense-page" lang="fa" dir="rtl">
      <div className="expense-panel">
        <TransactionTable
          transactions={transactions}
          onAddTransaction={handleOpenModal}
        />
      </div>

      {isModalOpen && (
        <TransactionModal
          onClose={handleCloseModal}
          onConfirm={handleAddTransaction}
        />
      )}
    </div>
  );
}
