import { useMemo, useState, useEffect } from "react";

import { Button, Card, PageHeader } from "../../components/ui";
import VendorFilters from "./VendorFilters";
import VendorTable from "./VendorTable";

// import { vendors } from "../../mock/vendors";

import styles from "./Vendors.module.css";
import { useNavigate } from "react-router-dom";
import { vendorService } from "../../services/vendorService";

function Vendors() {

  const navigate = useNavigate();
  const [vendors, setVendors] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
  });

  const fetchVendors = async () => {
    try {
      const response = await vendorService.getVendors();

      // console.log("Fetch vendors data:", response.data.data);
      setVendors(response.data.data);
    } catch (error) {
      console.error("Failed to fetch vendors:", error);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

 const filteredVendors = useMemo(() => {
    const { search, status } = filters;

    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.vendor.vendorName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        vendor.vendor.vendorCode
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ||
        vendor.status.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [vendors, filters]);
  // console.log(filters);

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

        <VendorTable
          vendors={vendors}
          onDeleteSuccess={fetchVendors}
        />
      </Card>
    </>
  );
}

export default Vendors;
