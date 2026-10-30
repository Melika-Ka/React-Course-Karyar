import AddTransactionForm from './AddTransactionForm';
import EditTransactionForm from './EditTransactionForm';
import './TransactionModal.css';

function openDialog(element) {
  if (element && !element.open) {
    element.showModal();
  }
}

function closeDialog(event) {
  event.currentTarget.closest('dialog').close();
}

export default function TransactionModal({ transaction, onClose }) {
  const isEditing = transaction != null;

  return (
    <dialog
      ref={openDialog}
      className="transaction-modal"
      aria-labelledby="transaction-modal-title"
      onClose={onClose}
    >
      <header className="modal-header">
        <h2 id="transaction-modal-title">
          {isEditing ? 'ویرایش تراکنش' : 'افزودن تراکنش'}
        </h2>

        <button
          type="button"
          className="modal-close"
          aria-label="بستن پنجره"
          onClick={closeDialog}
        >
          ×
        </button>
      </header>

      {isEditing ? (
        <EditTransactionForm
          key={transaction.id}
          transaction={transaction}
          onClose={closeDialog}
        />
      ) : (
        <AddTransactionForm onClose={closeDialog} />
      )}
    </dialog>
  );
}
