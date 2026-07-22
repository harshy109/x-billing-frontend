import clsx from "clsx";
import styles from "./Button.module.css";

function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className,
  ...props
}) {
  return (
    <button
      className={clsx(
        styles.button,
        styles[variant],
        styles[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      <>
  {loading && <span className={styles.spinner} />}
  {loading ? "Loading" : children}
</>
    </button>
  );
}

export default Button;