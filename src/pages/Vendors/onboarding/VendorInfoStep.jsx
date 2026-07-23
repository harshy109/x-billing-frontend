import { useFormContext } from "react-hook-form";
import { Input } from "../../../components/ui";
import styles from "./VendorOnboarding.module.css";
import Select from "../../../components/ui/Select/Select"

function VendorInfoStep() {
  const { register, formState :{errors} } = useFormContext();

  return (
    <>
      <h2 className={styles.title}>Vendor Information</h2>

      <div className={styles.form}>
        <Input
          label="Vendor Name"
          placeholder="e.g. DMart"
          {...register("vendor.vendorName" )}
          error={errors.vendor?.vendorName}
          helperText={errors.vendor?.vendorName?.message}
        />

        <Input
          label="Vendor Code"
          placeholder="e.g. VND001"
          {...register("vendor.vendorCode")}
          error={errors.vendor?.vendorCode}
          helperText={errors.vendor?.vendorCode?.message}
        />

        <Select
            label="Business Type"
            {...register("vendor.businessType")}
            error={errors.vendor?.businessType}
            helperText={errors.vendor?.businessType?.message}
        >
            <option value="">Select Business Type</option>
            <option value="Retail">Retail</option>
            <option value="Grocery">Grocery</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="Fashion">Fashion</option>
            <option value="Electronics">Electronics</option>
        </Select>

        <Select
            label="Country"
            {...register("vendor.country")}
            error={errors.vendor?.country}
            helperText={errors.vendor?.country?.message}
        >     
            <option value="">Select Country</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UAE">UAE</option>
        </Select>
        
        <Select
            label="Timezone"
            {...register("vendor.timezone")}
            error={errors.vendor?.timezone}
            helperText={errors.vendor?.timezone?.message}
        >
            <option value="">Select Timezone</option>
            <option value="Asia/Kolkata">Asia/Kolkata</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York</option>
        </Select>

        <Select
            label="Currency"
            {...register("vendor.currency")}
            error={errors.vendor?.currency}
            helperText={errors.vendor?.currency?.message}
        >
            <option value="">Select Currency</option>
            <option value="INR">INR</option>
            <option value="USD">USD</option>
            <option value="AED">AED</option>
        </Select>
      </div>
    </>
  );
}

export default VendorInfoStep;