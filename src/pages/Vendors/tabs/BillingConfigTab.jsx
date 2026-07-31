import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "../../../utils/toast";

import { Button, Card, Badge } from "../../../components/ui";

import styles from "./BillingConfigTab.module.css";
import { billingService } from "../../../services/billingService";

function BillingConfigTab({ vendor }) {
  const navigate = useNavigate();
  const [configs, setConfigs] = useState([]);
  const [selectedConfig, setSelectedConfig] = useState(null);

  useEffect(() => {
    fetchBillingConfigs();
  }, []);

  async function fetchBillingConfigs() {
    try {
      const response = await billingService.getBillingConfigsByVendor(
        vendor._id,
      );

      const data = response.data.data;

      setConfigs(data);

      if (data.length) {
        setSelectedConfig(data[0]);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // Temporary mock data
  //   const configs = [
  //     {
  //       id: 1,
  //       invoiceSeries: "VMM-2026",
  //       currency: "INR",
  //       taxType: "GST",
  //       taxPercentage: 18,
  //       effectiveFrom: "2026-07-01",
  //       status: "ACTIVE",
  //       version: 3,
  //     },
  //     {
  //       id: 2,
  //       invoiceSeries: "VMM-2025",
  //       currency: "INR",
  //       taxType: "GST",
  //       taxPercentage: 18,
  //       effectiveFrom: "2025-01-01",
  //       status: "INACTIVE",
  //       version: 2,
  //     },
  //     {
  //       id: 3,
  //       invoiceSeries: "VMM-2024",
  //       currency: "INR",
  //       taxType: "GST",
  //       taxPercentage: 18,
  //       effectiveFrom: "2024-01-01",
  //       status: "INACTIVE",
  //       version: 1,
  //     },
  //   ];

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this configuration?"))
      return;

    try {
      await billingService.deleteBillingConfig(id);
      toast.success("Configuration deleted.");
      fetchBillingConfigs();
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to delete configuration.",
      );
    }
  }

  if (!selectedConfig) {
    return (
      <Card>
        <p>No billing configuration found.</p>
        <Button
            onClick={() => navigate(`/vendors/${vendor._id}/billing/new`)}
          >
            + New Configuration
          </Button>
      </Card>
    );
  }
  return (
    <div className={styles.container}>
      <Card>
        <div className={styles.header}>
          <h3>Active Configuration</h3>

          <div className={styles.headerActions}>
            <Button
              onClick={() =>
                navigate(
                  `/vendors/${vendor._id}/billing/${selectedConfig._id}/edit`,
                )
              }
            >
              Edit
            </Button>
            {selectedConfig.status !== "ACTIVE" && (
              <button
                className={styles.deleteBtn}
                onClick={() => handleDelete(selectedConfig._id)}
                title="Delete configuration"
              >
                🗑
              </button>
            )}
          </div>
        </div>

        <div className={styles.details}>
          <Info label="Invoice Series" value={selectedConfig.invoiceSeries} />

          <Info label="Currency" value={selectedConfig.currency} />

          <Info
            label="Tax"
            value={`${selectedConfig.taxType} (${selectedConfig.taxPercentage}%)`}
          />

          <Info label="Effective From" value={selectedConfig.effectiveFrom} />

          <Info label="Status" value={selectedConfig.status} />
        </div>
      </Card>

      <Card>
        <div className={styles.header}>
          <h3>Configuration History</h3>

          <Button
            onClick={() => navigate(`/vendors/${vendor._id}/billing/new`)}
          >
            + New Configuration
          </Button>
        </div>

        <div className={styles.list}>
          {configs.map((config) => (
            <div
              key={config._id}
              className={`${styles.item}
                            ${
                              selectedConfig._id === config._id
                                ? styles.selected
                                : ""
                            }`}
              onClick={() => setSelectedConfig(config)}
            >
              <div className={styles.itemContent}>
                <div>
                  <strong>Version {config.version}</strong>
                  <p>{config.invoiceSeries}</p>
                </div>
                <Badge
                  variant={config.status === "ACTIVE" ? "success" : "danger"}
                >
                  {config.status}
                </Badge>
              </div>
              {config.status !== "ACTIVE" && (
                <button
                  className={styles.deleteBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(config._id);
                  }}
                  title="Delete configuration"
                >
                  🗑
                </button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className={styles.info}>
      <span>{label}</span>

      <strong>{value}</strong>
    </div>
  );
}

export default BillingConfigTab;
