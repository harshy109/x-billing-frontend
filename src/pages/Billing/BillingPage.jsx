import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";

import { Button, Card, PageHeader } from "../../components/ui";
import { billingService } from "../../services/billingService";
import BillingFilters from "./BillingFilters";
import BillingTable from "./BillingTable";
import styles from "./Billing.module.css";

function BillingPage() {
  const navigate = useNavigate();
  const [billings, setBillings] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
  });

  const handleRefresh = async () => {
    try {
      const response = await billingService.getBillings();
      setBillings(response?.data?.data ?? []);
    } catch {
      message.error("Failed to fetch billing records.");
    }
  };

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const response = await billingService.getBillings();

        if (isMounted) {
          setBillings(response?.data?.data ?? []);
        }
      } catch {
        if (isMounted) {
          message.error("Failed to fetch billing records.");
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredBillings = useMemo(() => {
    const searchTerm = filters.search.toLowerCase();

    return billings.filter((billing) => {
      const matchesSearch =
        billing.vendorId?.toLowerCase().includes(searchTerm) ||
        billing.billingType?.toLowerCase().includes(searchTerm) ||
        billing.currency?.toLowerCase().includes(searchTerm) ||
        billing.invoicePrefix?.toLowerCase().includes(searchTerm);

      const matchesStatus =
        filters.status === "All" || billing.status === filters.status;

      return matchesSearch && matchesStatus;
    });
  }, [billings, filters]);

  return (
    <>
      <PageHeader
        title="Billing"
        description="Manage billing configurations for vendors."
        actions={
          <Button onClick={() => navigate("/billing/new")}>
            Add Billing
          </Button>
        }
      />

      <Card className={styles.content}>
        <BillingFilters
          filters={filters}
          onSearch={(event) =>
            setFilters((prev) => ({ ...prev, search: event.target.value }))
          }
          onStatusChange={(value) =>
            setFilters((prev) => ({ ...prev, status: value }))
          }
        />

        <BillingTable
          billings={filteredBillings}
          onRefresh={handleRefresh}
        />
      </Card>
    </>
  );
}

export default BillingPage;