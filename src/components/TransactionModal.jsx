import AddTransactionForm from './AddTransactionForm';
import './TransactionModal.css';

function openDialog(element) {
  if (element && !element.open) {
    element.showModal();
  }
}

function closeDialog(event) {
  event.currentTarget.closest('dialog').close();
}

export default function TransactionModal({ onClose, onConfirm }) {
  return (
    <dialog
      ref={openDialog}
      className="transaction-modal"
      aria-labelledby="transaction-modal-title"
      onClose={onClose}
    >
      <header className="modal-header">
        <h2 id="transaction-modal-title">افزودن تراکنش</h2>

        <button
          type="button"
          className="modal-close"
          aria-label="بستن پنجره"
          onClick={closeDialog}
        >
          ×
        </button>
      </header>

      <AddTransactionForm
        onSubmitTransaction={onConfirm}
        onClose={closeDialog}
      />
    </dialog>
  );
}
