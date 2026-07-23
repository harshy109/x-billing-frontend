import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

const Input = forwardRef(
  (
    {
      label,
      error,
      helperText,
      className,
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

        <input
          ref={ref}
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
);

Input.displayName = "Input";

export default Input;