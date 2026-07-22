import clsx from "clsx";
import styles from "./Input.module.css";

function Input({
  label,
  error,
  helperText,
  className,
  ...props
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}

      <input
        className={clsx(
          styles.input,
          error && styles.error,
          className
        )}
        {...props}
      />

      {helperText && (
        <p className={styles.helper}>
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Input;