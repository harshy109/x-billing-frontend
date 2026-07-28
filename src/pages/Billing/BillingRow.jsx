import { Trash2, SquarePen } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Badge } from "../../components/ui";
import { billingService } from "../../services/billingService";

import styles from "./Billing.module.css";

function BillingRow({ billing }) {
  const navigate = useNavigate();

  async function handleDelete() {
    if (!window.confirm("Delete this billing configuration?")) return;

    await billingService.deleteBilling(billing._id);

    window.location.reload();
  }

  return (
    <tr>
      <td>{billing.vendorName}</td>

      <td>{billing.billingType}</td>

      <td>{billing.currency}</td>

      <td>{billing.paymentTerms} Days</td>

      <td>
        <Badge
          variant={
            billing.status === "ACTIVE"
              ? "success"
              : "danger"
          }
        >
          {billing.status}
        </Badge>
      </td>

      <td>
        <div className={styles.actions}>
          <Trash2
            size={18}
            onClick={handleDelete}
          />

          <SquarePen
            size={18}
            onClick={() =>
              navigate(`/billing/${billing._id}/edit`)
            }
          />
        </div>
      </td>
    </tr>
  );
}

export default BillingRow;
