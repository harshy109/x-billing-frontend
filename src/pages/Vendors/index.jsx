import { useMemo, useState } from "react";

import { Button, Card, PageHeader } from "../../components/ui";
import VendorFilters from "./VendorFilters";
import VendorTable from "./VendorTable";

import { vendors } from "../../mock/vendors";

import styles from "./Vendors.module.css";
import { useNavigate } from "react-router-dom";

function Vendors() {
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
  });

  const navigate = useNavigate();

  const filteredVendors = useMemo(() => {
    const { search, status } = filters;

    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.name.toLowerCase().includes(search.toLowerCase()) ||
        vendor.code.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || vendor.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [filters]);

  return (
    <>
      <PageHeader
        title="Vendors"
        description="Manage vendors and their billing configuration."
        actions={
          <Button onClick={()=>navigate("/vendors/new")}>Add Vendor</Button>
        }
      />

      <Card className={styles.content}>
        <VendorFilters filters={filters} setFilters={setFilters} />

        <VendorTable vendors={filteredVendors} />
      </Card>
    </>
  );
}

export default Vendors;
