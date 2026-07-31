import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "../../utils/toast";

import { Button, Card, PageHeader, Badge } from "../../components/ui";
import { billingService } from "../../services/billingService";

import styles from "./BillingConfig.module.css";

function BillingConfig() {
  const navigate = useNavigate();
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConfigs();
  }, []);

  async function fetchConfigs() {
    try {
      setLoading(true);
      const response = await billingService.getBillingConfigs();
      setConfigs(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load billing configurations.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this configuration?"))
      return;

    try {
      await billingService.deleteBillingConfig(id);
      toast.success("Configuration deleted.");
      fetchConfigs();
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to delete configuration.",
      );
    }
  }

  return (
    <div className={styles.content}>
      <PageHeader
        title="Billing Configurations"
        actions={
          <>
            <Button onClick={() => navigate("/billing-config/new")}>
              + New Configuration
            </Button>
            <Button variant="secondary" onClick={() => navigate(-1)}>
              Back
            </Button>
          </>
        }
      />

      <Card>
        <div className={styles.toolbar}>
          <div className={styles.filters}>
            {/* Future: search/filter inputs can go here */}
          </div>
        </div>

        {loading ? (
          <p>Loading configurations...</p>
        ) : configs.length === 0 ? (
          <p>No billing configurations found.</p>
        ) : (
          <div>
            {configs.map((config) => (
              <div key={config._id} className={styles.item}>
                <div
                  className={styles.itemInfo}
                  onClick={() =>
                    navigate(
                      `/vendors/${config.vendorId}/billing/${config._id}/edit`,
                    )
                  }
                >
                  <div>
                    <strong>{config.invoiceSeries}</strong>
                    <p>
                      Vendor: {config.vendorName} &middot; v{config.version}
                    </p>
                  </div>
                  <Badge
                    variant={config.status === "ACTIVE" ? "success" : "danger"}
                  >
                    {config.status}
                  </Badge>
                </div>
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(config._id)}
                  title="Delete"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default BillingConfig;
