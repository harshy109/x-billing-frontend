import clsx from "clsx";
import styles from "./Badge.module.css";

function Badge({ children, variant = "default" }) {
  return (
    <span
      className={clsx(
        styles.badge,
        styles[variant]
      )}
    >
      {children}
    </span>
  );
}

export default Badge;