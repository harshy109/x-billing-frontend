import { Outlet } from "react-router-dom";

import Sidebar from "../Sidebar/Sidebar";
import Navbar from "../Navbar/Navbar";

import styles from "./PageLayout.module.css";

function PageLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Navbar />

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default PageLayout;