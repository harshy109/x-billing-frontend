import { useFormContext } from "react-hook-form";
import styles from "./VendorOnboarding.module.css";

function ReviewStep() {
  const { getValues } = useFormContext();

  const formData = getValues();

  return (
    <>
      <h2 className={styles.title}>Review & Submit</h2>

      <div className={styles.reviewSection}>
        <h3>Vendor Information</h3>

        <div className={styles.reviewGrid}>
          <p><strong>Vendor Name:</strong> {formData.vendor.vendorName}</p>
          <p><strong>Vendor Code:</strong> {formData.vendor.vendorCode}</p>
          <p><strong>Business Type:</strong> {formData.vendor.businessType}</p>
          <p><strong>Country:</strong> {formData.vendor.country}</p>
          <p><strong>Timezone:</strong> {formData.vendor.timezone}</p>
          <p><strong>Currency:</strong> {formData.vendor.currency}</p>
        </div>
      </div>

      <div className={styles.reviewSection}>
        <h3>Organization Information</h3>

        <div className={styles.reviewGrid}>
          <p><strong>Name:</strong> {formData.organization.organizationName}</p>
          <p><strong>Code:</strong> {formData.organization.organizationCode}</p>
          <p><strong>GST:</strong> {formData.organization.gstNumber}</p>
          <p><strong>PAN:</strong> {formData.organization.panNumber}</p>
          <p><strong>Email:</strong> {formData.organization.email}</p>
          <p><strong>Phone:</strong> {formData.organization.phone}</p>
          <p><strong>Address 1:</strong> {formData.organization.addressLine1}</p>
          <p><strong>Address 2:</strong> {formData.organization.addressLine2}</p>
          <p><strong>City:</strong> {formData.organization.city}</p>
          <p><strong>State:</strong> {formData.organization.state}</p>
          <p><strong>Postal Code:</strong> {formData.organization.postalCode}</p>
          <p><strong>Website:</strong> {formData.organization.website}</p>
        </div>
      </div>

      <div className={styles.reviewSection}>
        <h3>Vendor Administrator</h3>

        <div className={styles.reviewGrid}>
          <p><strong>First Name:</strong> {formData.admin.firstName}</p>
          <p><strong>Last Name:</strong> {formData.admin.lastName}</p>
          <p><strong>Email:</strong> {formData.admin.email}</p>
          <p><strong>Phone:</strong> {formData.admin.phone}</p>
          <p><strong>Employee ID:</strong> {formData.admin.employeeId}</p>
          <p><strong>Designation:</strong> {formData.admin.designation}</p>
        </div>
      </div>
    </>
  );
}

export default ReviewStep;