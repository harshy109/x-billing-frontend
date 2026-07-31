import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader, Button, Card } from "../../components/ui";
import { Building2, CreditCard, Settings } from "lucide-react";

import { vendorService } from "../../services/vendorService";
import { billingService } from "../../services/billingService";

import styles from "./Dashboard.module.css";

function Dashboard() {
  const navigate = useNavigate();
  const [vendorCount, setVendorCount] = useState(null);
  const [activeConfigCount, setActiveConfigCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      setLoading(true);

      const [vendorRes, configRes] = await Promise.all([
        vendorService.getVendors(),
        billingService.getBillingConfigs(),
      ]);

      const vendors = vendorRes.data.data || [];
      const configs = configRes.data.data || [];

      setVendorCount(vendors.length);
      setActiveConfigCount(configs.filter((c) => c.status === "ACTIVE").length);
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  }

  const summaryCards = [
    {
      label: "Total Vendors",
      value: loading ? "..." : vendorCount ?? "—",
      icon: Building2,
      color: "#2563eb",
      link: "/vendors",
    },
    {
      label: "Active Configurations",
      value: loading ? "..." : activeConfigCount ?? "—",
      icon: CreditCard,
      color: "#059669",
      link: "/billing-config",
    },
    {
      label: "Pending Actions",
      value: "—",
      icon: Settings,
      color: "#d97706",
      link: "#",
    },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Monitor billing activity and platform health."
        actions={
          <Button onClick={() => navigate("/vendors/new")}>
            + New Vendor
          </Button>
        }
      />

      <div className={styles.grid}>
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <Card
              key={card.label}
              className={styles.card}
              onClick={() => navigate(card.link)}
            >
              <div className={styles.cardHeader}>
                <div
                  className={styles.iconWrapper}
                  style={{ background: `${card.color}15`, color: card.color }}
                >
                  <Icon size={24} />
                </div>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardLabel}>{card.label}</p>
                <h2 className={styles.cardValue}>{card.value}</h2>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;