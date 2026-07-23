import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./Textarea.module.css";

const Textarea = forwardRef(
  (
    {
      label,
      error,
      helperText,
      className,
      rows = 4,
      ...props
    },
    ref
  ) => {
    return (
      <div className={styles.container}>
        {label && (
          <label className={styles.label}>
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          rows={rows}
          className={clsx(
            styles.textarea,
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
);

Textarea.displayName = "Textarea";

export default Textarea;