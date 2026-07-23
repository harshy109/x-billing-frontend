import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./Select.module.css";

const Select = forwardRef(
  (
    {
      label,
      error,
      helperText,
      className,
      children,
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

        <select
          ref={ref}
          className={clsx(
            styles.select,
            error && styles.error,
            className
          )}
          {...props}
        >
          {children}
        </select>

        {helperText && (
          <p className={styles.helper}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;