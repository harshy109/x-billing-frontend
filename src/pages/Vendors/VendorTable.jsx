import {useState, useEffect} from "react";

import VendorRow from "./VendorRow";
import {vendorService} from "../../services/vendorService"
import styles from "./Vendors.module.css";

function VendorTable({vendors, onDeleteSuccess}) {
  
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Type</th>
          <th>Country</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {vendors.map((vendor) => (
          <VendorRow
            key={vendor._id}
            vendor={vendor.vendor}
            status={vendor.status}
            id={vendor._id}
            onDeleteSuccess = {onDeleteSuccess}
          />
        ))}
      </tbody>
    </table>
  );
}

export default VendorTable;
