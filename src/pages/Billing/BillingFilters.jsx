import { Input, Select } from "antd";
import styles from "./Billing.module.css";

function BillingFilters({ filters, onSearch, onStatusChange }) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.filters}>
        <div className={styles.field}>
          <label>Search</label>
          <Input
            placeholder="Search billing records..."
            value={filters.search}
            onChange={onSearch}
          />
        </div>

        <div className={styles.field}>
          <label>Status</label>
          <Select value={filters.status} onChange={onStatusChange}>
            <Select.Option value="All">All</Select.Option>
            <Select.Option value="ACTIVE">Active</Select.Option>
            <Select.Option value="INACTIVE">Inactive</Select.Option>
          </Select>
        </div>
      </div>
    </div>
  );
}

export default BillingFilters;