
function ConfirmDialog({ isOpen, taskTitle, onConfirm, onCancel }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="confirm-overlay">
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <h2 id="confirm-title">Delete Task?</h2>

        <p>
          Are you sure you want to delete
          {" "}
          <strong>{taskTitle}</strong>?
          This action cannot be undone.
        </p>

        <div className="confirm-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete-btn"
            onClick={onConfirm}
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
