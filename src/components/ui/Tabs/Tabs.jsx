import { useState } from "react";
import styles from "./Tabs.module.css";

function Tabs({ items = [], defaultActiveKey }) {
  const [activeKey, setActiveKey] = useState(
    defaultActiveKey || items[0]?.key
  );

  const activeItem = items.find((item) => item.key === activeKey);

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList}>
        {items.map((item) => (
          <button
            key={item.key}
            className={`${styles.tab} ${
              activeKey === item.key ? styles.active : ""
            }`}
            onClick={() => setActiveKey(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.tabContent}>
        {activeItem?.children}
      </div>
    </div>
  );
}

export default Tabs;