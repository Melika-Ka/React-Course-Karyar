import './TransactionTable.css';
import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import TransactionCards from './TransactionCards';
export default function TransactionTable({
  onAddTransaction,
  onEditTransaction,
}) {
  const { transactions, dispatch } = useContext(TransactionContext);
  function handleDeleteTransaction(id) {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id,
    });
  }
  return (
    <section className="transactions-card">
      <header className="transactions-header">
        <h1 id="transactions-title">تراکنش‌ها</h1>

        <button
          type="button"
          className="add-transaction-button"
          onClick={onAddTransaction}
        >
          افزودن تراکنش آزمایشی
        </button>
      </header>

      {transactions.length === 0 ? (
        <p className="transactions-empty" role="status">
          هنوز تراکنشی ثبت نکرده‌اید. برای شروع، روی «افزودن تراکنش» بزنید.
        </p>
      ) : (
        <>
          <div className="table-scroll">
            <table
              className="transactions-table"
              aria-labelledby="transactions-title"
            >
              <thead>
                <tr>
                  <th scope="col">تاریخ</th>
                  <th scope="col">درآمد (تومان)</th>
                  <th scope="col">هزینه (تومان)</th>
                  <th scope="col">شرح</th>
                  <th scope="col">عملیات</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <bdi dir="ltr">{transaction.date}</bdi>
                    </td>

                    <td className="amount-income">
                      {transaction.type === 'income' ? (
                        <bdi dir="ltr">
                          +{transaction.amount.toLocaleString('fa-IR')}
                        </bdi>
                      ) : null}
                    </td>

                    <td className="amount-expense">
                      {transaction.type === 'expense' ? (
                        <bdi dir="ltr">
                          -{transaction.amount.toLocaleString('fa-IR')}
                        </bdi>
                      ) : null}
                    </td>

                    <td>{transaction.description}</td>
                    <td>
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <TransactionCards onEditTransaction={onEditTransaction} />
        </>
      )}
      <TransactionCards />
    </section>
  );
}
