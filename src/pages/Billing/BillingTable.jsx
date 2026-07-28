import styles from "./Billing.module.css";
import BillingRow from "./BillingRow";

function BillingTable({ billings }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Vendor</th>
          <th>Type</th>
          <th>Currency</th>
          <th>Payment Terms</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {billings.map((billing) => (
          <BillingRow
            key={billing._id}
            billing={billing}
          />
        ))}
      </tbody>
    </table>
  );
}

export default BillingTable;