import TransactionTable from './components/TransactionTable';
import { transactions } from './data/transactions';

export default function App() {
  return (
    <main className="app" lang="fa" dir="rtl">
      <TransactionTable transactions={transactions} />
    </main>
  );
}
