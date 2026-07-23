import { useFormContext } from "react-hook-form";
import { Input } from "../../../components/ui";
import styles from "./VendorOnboarding.module.css";
import PhoneInput from "../../../components/ui/PhoneInput/PhoneInput"
import Textarea from "../../../components/ui/Textarea/Textarea"
function OrganizationStep() {
  const { register, formState : {errors} } = useFormContext();

  return (
    <>
      <h2 className={styles.title}>Organization Information</h2>

      <div className={styles.form}>
        <Input
          label="Organization Name"
          placeholder="e.g. DMart India Pvt Ltd"
          {...register("organization.organizationName")}
          error={errors.organization?.organizationName}
          helperText={errors.organization?.organizationName?.message }
        />

        <Input
          label="Organization Code"
          placeholder="ORG001"
          {...register("organization.organizationCode")}
          error={errors.organization?.organizationCode}
          helperText={errors.organization?.organizationCode?.message }
        />

        <Input
          label="GST Number"
          placeholder="Enter GST Number"
          {...register("organization.gstNumber")}
          error={errors.organization?.gstNumber}
          helperText={errors.organization?.gstNumber?.message }
        />

        <Input
          label="PAN Number"
          placeholder="Enter PAN Number"
          {...register("organization.panNumber")}
          error={errors.organization?.panNumber}
          helperText={errors.organization?.panNumber?.message }
        />

        <Input
          label="Registered Email"
          placeholder="organization@example.com"
          {...register("organization.email")}
          error={errors.organization?.email}
          helperText={errors.organization?.email?.message }
        />

        <PhoneInput
          label="Contact Number"
          placeholder="+91 XXXXX XXXXX"
          {...register("organization.phone")}
          error={errors.organization?.phone}
          helperText={errors.organization?.phone?.message }
        />

        <div className={styles.fullWidth}>
          <Textarea
            label="Address Line 1"
            placeholder="Building / Street"
            {...register("organization.addressLine1")}
            error={errors.organization?.addressLine1}
          helperText={errors.organization?.addressLine1?.message }
          />
        </div>

        <div className={styles.fullWidth}>
          <Textarea
            label="Address Line 2"
            placeholder="Area / Landmark"
            {...register("organization.addressLine2")}
            error={errors.organization?.addressLine2}
          helperText={errors.organization?.addressLine2?.message }
          />
        </div>

        <Input
          label="City"
          placeholder="City"
          {...register("organization.city")}
          error={errors.organization?.city}
          helperText={errors.organization?.city?.message }
        />

        <Input
          label="State"
          placeholder="State"
          {...register("organization.state")}
          error={errors.organization?.state}
          helperText={errors.organization?.state?.message }
        />

        <Input
          label="Postal Code"
          placeholder="Postal Code"
          {...register("organization.postalCode")}
          error={errors.organization?.postalCode}
          helperText={errors.organization?.postalCode?.message }
        />

        <Input
          label="Website"
          placeholder="https://example.com"
          {...register("organization.website")}
          error={errors.organization?.website}
          helperText={errors.organization?.website?.message }
        />
      </div>
    </>
  );
}

export default OrganizationStep;