import { useEffect, useMemo, useState } from "react";
import { FileCog } from "lucide-react";
import { toast } from "../../utils/toast";

import { Badge, Button, Card } from "../../components/ui";
// import BillingForm from "../Billing/BillingForm";
import { billingService } from "../../services/billingService";
import styles from "./VendorDetails.module.css";

function BillingConfigTab({ vendor }) {
  const [billing, setBilling] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  const vendorDetails = vendor?.vendor || vendor;

  const vendorLabel = useMemo(() => {
    if (!vendorDetails) return "";

    return `${vendorDetails.vendorCode} - ${vendorDetails.vendorName}`;
  }, [vendorDetails]);

  async function loadBilling() {
    if (!vendor?._id) return;

    try {
      setLoading(true);

      const response = await billingService.getBillingByVendorId(vendor._id);

      setBilling(response?.data?.data ?? null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load billing configuration.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBilling();
  }, [vendor?._id]);

  if (loading) {
    return <Card>Loading billing configuration...</Card>;
  }

  if (isCreating) {
    return (
      <Card>
        <div className={styles.formHeader}>
          <h2>Billing Configuration</h2>
          <p>Vendor: {vendorLabel}</p>
        </div>

        <BillingForm
          mode="vendor"
          vendor={vendor}
          billing={billing}
          redirectTo={null}
          onCancel={() => setIsCreating(false)}
          onSuccess={async () => {
            setIsCreating(false);
            await loadBilling();
          }}
        />
      </Card>
    );
  }

  if (!billing) {
    return (
      <Card>
        <div className={styles.emptyState}>
          <FileCog size={54} strokeWidth={1.5} />
          <h3>No Billing Configuration Found</h3>
          <p>Create a billing configuration for this vendor.</p>
          <Button onClick={() => setIsCreating(true)}>
            Create Billing Configuration
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className={styles.formHeader}>
        <h2>Billing Configuration</h2>
        <p>Vendor: {vendorLabel}</p>
      </div>

      <div className={styles.billingSummary}>
        <div className={styles.detailItem}>
          <p className={styles.label}>Billing Type</p>
          <p className={styles.value}>{billing.billingType}</p>
        </div>
        <div className={styles.detailItem}>
          <p className={styles.label}>Payment Terms</p>
          <p className={styles.value}>{billing.paymentTerms} Days</p>
        </div>
        <div className={styles.detailItem}>
          <p className={styles.label}>Status</p>
          <Badge variant={billing.status === "ACTIVE" ? "success" : "danger"}>
            {billing.status}
          </Badge>
        </div>
      </div>

      <Button onClick={() => setIsCreating(true)}>
        Edit Billing Configuration
      </Button>
    </Card>
  );
}

export default BillingConfigTab;
