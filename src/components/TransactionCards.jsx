import './TransactionCards.css';
import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
export default function TransactionCards({ onEditTransaction }) {
  const { transactions, dispatch } = useContext(TransactionContext);
  function handleDeleteTransaction(id) {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id,
    });
  }
  return (
    <ul className="transaction-cards" aria-labelledby="transactions-title">
      {transactions.map((transaction) => (
        <li className="transaction-mobile-card" key={transaction.id}>
          <div className="transaction-mobile-top">
            <bdi className="transaction-mobile-date" dir="ltr">
              {transaction.date}
            </bdi>

            <span
              className={`transaction-mobile-amount ${
                transaction.type === 'income'
                  ? 'amount-income'
                  : 'amount-expense'
              }`}
            >
              <bdi dir="ltr">
                {transaction.type === 'income' ? '+' : '-'}
                {transaction.amount.toLocaleString('fa-IR')}
              </bdi>{' '}
              تومان
            </span>
          </div>

          <p className="transaction-mobile-description">
            {transaction.description}
          </p>
          <button
            type="button"
            onClick={() => handleDeleteTransaction(transaction.id)}
            aria-label={`حذف تراکنش ${transaction.description}`}
          >
            حذف
          </button>
          <button
            type="button"
            onClick={() => onEditTransaction(transaction)}
            aria-label={`ویرایش تراکنش ${transaction.description}`}
          >
            ویرایش
          </button>
        </li>
      ))}
    </ul>
  );
}
