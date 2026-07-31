import { Button } from "../../components/ui";
import styles from "./DeleteConfirmationModal.module.css";

function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  loading = false,
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h3>Delete Vendor</h3>

        <p>
          Are you sure you want to delete this vendor?
          <br />
          This action cannot be undone.
        </p>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>

          <Button onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmationModal;