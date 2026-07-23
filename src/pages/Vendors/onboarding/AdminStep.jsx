import { useFormContext } from "react-hook-form";
import { Input } from "../../../components/ui";
import styles from "./VendorOnboarding.module.css";
import PhoneInput from "../../../components/ui/PhoneInput/PhoneInput";

function AdminStep() {
  const { register, formState : {errors} } = useFormContext();

  return (
    <>
      <h2 className={styles.title}>Vendor Administrator</h2>

      <div className={styles.form}>
        <Input
          label="First Name"
          placeholder="John"
          {...register("admin.firstName")}
          error={errors.admin?.firstName}
          helperText={errors.admin?.firstName?.message }
        />

        <Input
          label="Last Name"
          placeholder="Doe"
          {...register("admin.lastName")}
          error={errors.admin?.lastName}
          helperText={errors.admin?.lastName?.message }
        />

        <Input
          label="Email Address"
          placeholder="john.doe@vendor.com"
          {...register("admin.email")}
          error={errors.admin?.email}
          helperText={errors.admin?.email?.message }
        />

        <PhoneInput
          label="Phone Number"
          placeholder="+91 XXXXX XXXXX"
          {...register("admin.phone")}
          error={errors.admin?.phone}
          helperText={errors.admin?.phone?.message }
        />

        <Input
          label="Employee ID"
          placeholder="EMP001"
          {...register("admin.employeeId")}
          error={errors.admin?.employeeId}
          helperText={errors.admin?.employeeId?.message }
        />

        <Input
          label="Designation"
          placeholder="Vendor Admin"
          {...register("admin.designation")}
          error={errors.admin?.designation}
          helperText={errors.admin?.designation?.message }
        />
      </div>
    </>
  );
}

export default AdminStep;