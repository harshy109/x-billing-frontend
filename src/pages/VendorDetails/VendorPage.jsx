import { useEffect, useMemo, useState } from "react";
import { toast } from "../../utils/toast";
import { Tabs } from "../../components/ui";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { Badge, Button, Card, PageHeader } from "../../components/ui";
import { vendorService } from "../../services/vendorService";
import BillingConfigTab from "./BillingConfigTab";
import TemplatesTab from "./TemplatesTab";
import styles from "./VendorDetails.module.css";

function VendorDetailsTab({ vendor }) {
  const vendorDetails = vendor.vendor || {};
  const organization = vendor.organization || {};

  const items = [
    ["Vendor Code", vendorDetails.vendorCode],
    ["Business Type", vendorDetails.businessType],
    ["Country", vendorDetails.country],
    ["Timezone", vendorDetails.timezone],
    ["Currency", vendorDetails.currency],
    ["Organization", organization.organizationName],
    ["GST Number", organization.gstNumber],
    ["Email", organization.email],
  ];

  return (
    <Card>
      <div className={styles.detailsGrid}>
        {items.map(([label, value]) => (
          <div className={styles.detailItem} key={label}>
            <p className={styles.label}>{label}</p>
            <p className={styles.value}>{value || "-"}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function VendorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVendor() {
      try {
        setLoading(true);

        const response = await vendorService.getVendorById(id);
        setVendor(response?.data?.data ?? null);
      } catch (err) {
        console.error(err);
        toast.error("Unable to load vendor details.");
        navigate("/vendors");
      } finally {
        setLoading(false);
      }
    }

    loadVendor();
  }, [id, navigate]);

  const vendorDetails = vendor?.vendor || {};
  const initials = useMemo(() => {
    const name = vendorDetails.vendorName || "";

    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }, [vendorDetails.vendorName]);

  if (loading) {
    return <Card>Loading vendor details...</Card>;
  }

  if (!vendor) {
    return <Card>Vendor not found.</Card>;
  }

  return (
    <>
      <PageHeader
        title="Vendor Details"
        actions={
          <Button variant="secondary" onClick={() => navigate("/vendors")}>
            <ArrowLeft size={16} />
            Back
          </Button>
        }
      />

      <Card className={styles.headerCard}>
        <div className={styles.avatar}>{initials || "V"}</div>
        <div>
          <div className={styles.titleRow}>
            <h2 className={styles.vendorName}>{vendorDetails.vendorName}</h2>
            <Badge variant={vendor.status === "ACTIVE" ? "success" : "danger"}>
              {vendor.status}
            </Badge>
          </div>
          <p className={styles.meta}>
            Vendor Code: {vendorDetails.vendorCode || "-"}
          </p>
        </div>
      </Card>

      <Tabs
        items={[
          {
            key: "details",
            label: "Vendor Details",
            children: <VendorDetailsTab vendor={vendor} />,
          },
          {
            key: "billing",
            label: "Billing Config",
            children: <BillingConfigTab vendor={vendor} />,
          },
          {
            key: "templates",
            label: "Templates",
            children: <TemplatesTab />,
          },
        ]}
      />
    </>
  );
}

export default VendorPage;
