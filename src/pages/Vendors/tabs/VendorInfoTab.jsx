import { useNavigate } from "react-router-dom";
import { Button, Card } from "../../../components/ui";

import styles from "../VendorDetails.module.css";

function VendorInfoTab({ vendor }) {
  const navigate = useNavigate();

  return (
    <div className={styles.vendorInfo}>
      <Card>
        <div className={styles.sectionHeader}>
          <h3>Vendor Information</h3>

          <Button onClick={() => navigate(`/vendors/${vendor._id}/edit`)}>
            Edit Vendor
          </Button>
        </div>

        <div className={styles.grid}>
          <InfoItem label="Vendor Name" value={vendor.vendor.vendorName} />

          <InfoItem label="Vendor Code" value={vendor.vendor.vendorCode} />

          <InfoItem label="Business Type" value={vendor.vendor.businessType} />

          <InfoItem label="Country" value={vendor.vendor.country} />

          <InfoItem label="Timezone" value={vendor.vendor.timezone} />

          <InfoItem label="Currency" value={vendor.vendor.currency} />

          <InfoItem label="Status" value={vendor.status} />
        </div>
      </Card>

      <Card>
        <div className={styles.sectionHeader}>
            <h3>Organization Information</h3>
        </div>

        <div className={styles.grid}>
          <InfoItem
            label="Organization Name"
            value={vendor.organization.organizationName}
          />

          <InfoItem
            label="Organization Code"
            value={vendor.organization.organizationCode}
          />

          <InfoItem label="GST Number" value={vendor.organization.gstNumber} />

          <InfoItem label="PAN Number" value={vendor.organization.panNumber} />

          <InfoItem label="Email" value={vendor.organization.email} />

          <InfoItem label="Phone" value={vendor.organization.phone} />

          <InfoItem label="Website" value={vendor.organization.website} />

          <InfoItem
            label="Address"
            value={`${vendor.organization.addressLine1},
${vendor.organization.city},
${vendor.organization.state}
${vendor.organization.postalCode}`}
          />
        </div>
      </Card>

      <Card>
        <div className={styles.sectionHeader}>
            <h3>Admin Information</h3>
        </div>

        <div className={styles.grid}>
          <InfoItem label="First Name" value={vendor.admin.firstName} />

          <InfoItem label="Last Name" value={vendor.admin.lastName} />

          <InfoItem label="Email" value={vendor.admin.email} />

          <InfoItem label="Phone" value={vendor.admin.phone} />

          <InfoItem label="Employee ID" value={vendor.admin.employeeId} />

          <InfoItem label="Designation" value={vendor.admin.designation} />
        </div>
      </Card>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className={styles.infoItem}>
      <span>{label}</span>

      <strong>{value || "-"}</strong>
    </div>
  );
}

export default VendorInfoTab;
