import './AddTransactionForm.css';
import { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
export default function AddTransactionForm({ onClose }) {
  const { dispatch } = useContext(TransactionContext);

  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const numericAmount = Number(amount);
    const cleanDescription = description.trim();

    if (
      !date ||
      !Number.isSafeInteger(numericAmount) ||
      numericAmount <= 0 ||
      !cleanDescription
    ) {
      setError('تاریخ و شرح را وارد کن و مبلغ را یک عدد صحیحِ مثبت بنویس.');
      return;
    }

    const selectedDate = new Date(`${date}T12:00:00`);

    if (Number.isNaN(selectedDate.getTime())) {
      setError('یک تاریخ معتبر انتخاب کن.');
      return;
    }

    const transactionData = {
      date: selectedDate.toLocaleDateString('fa-IR-u-ca-persian', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }),
      amount: numericAmount,
      type,
      description: cleanDescription,
    };

    const newTransaction = {
      ...transactionData,
      id: crypto.randomUUID(),
    };

    dispatch({
      type: 'ADD_TRANSACTION',
      payload: newTransaction,
    });

    onClose(event);
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <label className="transaction-form-row">
        <span>تاریخ</span>
        <input
          type="date"
          name="date"
          dir="ltr"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </label>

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

      <div className="transaction-form-row">
        <span id="transaction-type-label">نوع تراکنش</span>

        <div
          className="transaction-type-options"
          role="radiogroup"
          aria-labelledby="transaction-type-label"
        >
          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={type === 'income'}
              onChange={(event) => setType(event.target.value)}
            />
            درآمد
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={type === 'expense'}
              onChange={(event) => setType(event.target.value)}
            />
            هزینه
          </label>
        </div>
      </div>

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
          ثبت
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
