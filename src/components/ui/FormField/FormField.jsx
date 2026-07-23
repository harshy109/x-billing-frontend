import styles from "./FormField.module.css";

function FormField({
  label,
  error,
  children,
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}

      {children}

      {error && (
        <p className={styles.error}>
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormField;