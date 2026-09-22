import { useState } from 'react';
import TransactionTable from './components/TransactionTable';
import { transactions as initialTransactions } from './data/transactions';
import TransactionModal from './components/TransactionModal';

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <main className="app" lang="fa" dir="rtl">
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
    </main>
  );
}
