import { Bell, Search, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

import styles from "./Navbar.module.css";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/vendors": "Vendors",
  "/billing-config": "Billing Configuration",
  "/audit": "Audit Logs",
  "/billing-jobs": "Billing Jobs",
};

function Navbar() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || "";

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <h2>{title}</h2>
      </div>

      <div className={styles.right}>
        <div className={styles.search}>
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className={styles.iconButton}>
          <Bell size={20} />
        </button>

        <button className={styles.userButton}>
          <div className={styles.avatar}>HS</div>
          <span>Harshita</span>
          <ChevronDown size={18} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;