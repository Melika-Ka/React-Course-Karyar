import { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import './AddTransactionForm.css';

export default function EditTransactionForm({ transaction, onClose }) {
  const { dispatch } = useContext(TransactionContext);

  const [amount, setAmount] = useState(String(transaction.amount));
  const [type, setType] = useState(transaction.type);
  const [description, setDescription] = useState(transaction.description);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const numericAmount = Number(amount);
    const cleanDescription = description.trim();

    if (
      !Number.isSafeInteger(numericAmount) ||
      numericAmount <= 0 ||
      !cleanDescription
    ) {
      setError('شرح را وارد کن و مبلغ را یک عدد صحیحِ مثبت بنویس.');
      return;
    }

    dispatch({
      type: 'EDIT_TRANSACTION',
      payload: {
        id: transaction.id,
        amount: numericAmount,
        type,
        description: cleanDescription,
      },
    });

    onClose(event);
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <p>
        تاریخ تراکنش: <bdi>{transaction.date}</bdi>
      </p>

      <label className="transaction-form-row">
        <span>مبلغ (تومان)</span>
        <input
          type="number"
          name="amount"
          dir="ltr"
          min="1"
          step="1"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />
      </label>

      <label className="transaction-form-row">
        <span>نوع تراکنش</span>
        <select
          name="type"
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="income">درآمد</option>
          <option value="expense">هزینه</option>
        </select>
      </label>

      <label className="transaction-form-row">
        <span>شرح</span>
        <input
          type="text"
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />
      </label>

      {error && (
        <p className="transaction-form-error" role="alert">
          {error}
        </p>
      )}

      <div className="modal-actions">
        <button type="submit" className="modal-button modal-button-primary">
          ذخیرهٔ تغییرات
        </button>

        <button
          type="button"
          className="modal-button modal-button-secondary"
          onClick={onClose}
        >
          انصراف
        </button>
      </div>
    </form>
  );
}
