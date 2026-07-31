import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import styles from "./VendorDetails.module.css";

import { vendorService } from "../../services/vendorService";

import VendorInfoTab from "./tabs/VendorInfoTab";
import BillingConfigTab from "./tabs/BillingConfigTab";
import InvoiceTemplateTab from "./tabs/InvoiceTemplateTab";

function VendorDetails() {
  const { id } = useParams();

  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("vendor");

  useEffect(() => {
    fetchVendor();
  }, []);

  async function fetchVendor() {
    try {
      const response = await vendorService.getVendorById(id);

      setVendor(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!vendor) {
    return <h2>Vendor not found.</h2>;
  }

  return (
    <div className={styles.container}>

      <div className={styles.header}>
        <h1>{vendor.vendor.vendorName}</h1>

        <p>{vendor.vendor.vendorCode}</p>
      </div>

      <div className={styles.tabs}>

        <button
          className={activeTab === "vendor" ? styles.active : ""}
          onClick={() => setActiveTab("vendor")}
        >
          Vendor Details
        </button>

        <button
          className={activeTab === "billing" ? styles.active : ""}
          onClick={() => setActiveTab("billing")}
        >
          Billing Configuration
        </button>

        <button
          className={activeTab === "invoice" ? styles.active : ""}
          onClick={() => setActiveTab("invoice")}
        >
          Invoice Template
        </button>

      </div>

      <div className={styles.content}>

        {activeTab === "vendor" && (
          <VendorInfoTab vendor={vendor} />
        )}

        {activeTab === "billing" && (
          <BillingConfigTab vendor={vendor} />
        )}

        {activeTab === "invoice" && (
          <InvoiceTemplateTab vendor={vendor} />
        )}

      </div>

    </div>
  );
}

export default VendorDetails;