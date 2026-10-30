import { useEffect, useReducer } from 'react';
import { TransactionContext } from './TransactionContext';
import transactionReducer from '../reducers/transactionReducer';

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

export default function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(
    transactionReducer,
    [],
    loadTransactions,
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error('ذخیرهٔ تراکنش‌ها انجام نشد:', error);
    }
  }, [transactions]);

  return (
    <TransactionContext.Provider value={{ transactions, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}
