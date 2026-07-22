import VendorRow from "./VendorRow";

import styles from "./Vendors.module.css";

function VendorTable({vendors}) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Type</th>
          <th>Country</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {vendors.map((vendor) => (
          <VendorRow
            key={vendor.id}
            vendor={vendor}
          />
        ))}
      </tbody>
    </table>
  );
}

export default VendorTable;