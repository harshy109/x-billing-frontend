import { NavLink } from "react-router-dom";
import { navigationItems } from "../../../constants/navigation";

import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>XB</div>

        <div>
          <h2>X Billing</h2>
          <p>Admin Portal</p>
        </div>
      </div>

      <nav className={styles.navigation}>
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ""}`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className={styles.profile}>
        <div className={styles.avatar}>HS</div>

        <div>
          <h4>Harshita Salvi</h4>
          <p>Administrator</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;