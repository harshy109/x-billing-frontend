import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button, Card, PageHeader } from "../../components/ui";

import BillingFilters from "./BillingFilters";
import BillingTable from "./BillingTable";

import { billingService } from "../../services/billingService";

import styles from "./Billing.module.css";

function Billing() {
  const navigate = useNavigate();

  const [billings, setBillings] = useState([]);

  const [filters, setFilters] = useState({
    search: "",
    status: "All",
  });

  useEffect(() => {
    loadBillings();
  }, []);

  async function loadBillings() {
    const response = await billingService.getBillings();
    setBillings(response.data.data);
  }

  const filteredBillings = useMemo(() => {
    const { search, status } = filters;

    return billings.filter((billing) => {
      const vendorName =
        billing.vendor?.vendorName?.toLowerCase() || "";

      const matchesSearch = vendorName.includes(
        search.toLowerCase()
      );

      const matchesStatus =
        status === "All" ||
        billing.status.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [billings, filters]);

  return (
    <>
      <PageHeader
        title="Billing Configurations"
        description="Manage vendor billing configurations."
        actions={
          <Button onClick={() => navigate("/billing/new")}>
            Add Billing
          </Button>
        }
      />

      <Card className={styles.content}>
        <BillingFilters
          filters={filters}
          setFilters={setFilters}
        />

        <BillingTable billings={filteredBillings} />
      </Card>
    </>
  );
}

export default Billing;
