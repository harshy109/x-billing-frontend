import { useMemo, useState } from "react";

import { Button, Card, PageHeader } from "../../components/ui";
import VendorFilters from "./VendorFilters";
import VendorTable from "./VendorTable";

import { vendors } from "../../mock/vendors";

import styles from "./Vendors.module.css";

function Vendors() {
  const [search, setSearch] = useState("");

  const filteredVendors = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return vendors;

    return vendors.filter(
      ({ name, code }) =>
        name.toLowerCase().includes(keyword) ||
        code.toLowerCase().includes(keyword)
    );
  }, [search]);

  return (
    <>
      <PageHeader
        title="Vendors"
        description="Manage vendors and their billing configuration."
        actions={<Button>Add Vendor</Button>}
      />

      <Card className={styles.content}>
        <VendorFilters
          search={search}
          onSearchChange={setSearch}
        />

        <VendorTable vendors={filteredVendors} />
      </Card>
    </>
  );
}

export default Vendors;