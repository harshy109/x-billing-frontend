import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { billingSchema } from "./billingSchema";
import { useEffect, useState } from "react";
import { vendorService } from "../../services/vendorService";
import Select from "../../components/ui/Select/Select";
import { Button, Card, Input } from "../../components/ui";

import styles from "./BillingConfig.module.css";

import { billingService } from "../../services/billingService";
import { toast } from "../../utils/toast";
import { useNavigate, useParams } from "react-router-dom";

const defaultValues = {
  vendorId: "",
  vendorName: "",

  currency: "INR",

  taxType: "GST",
  taxPercentage: 18,

  invoiceSeries: "",
  nextInvoiceNumber: 1001,

  effectiveFrom: "",

  status: "ACTIVE",
};

function BillingConfigForm() {
  const navigate = useNavigate();
  const { id: vendorId, billingConfigId } = useParams();
  const isEditMode = Boolean(billingConfigId);
  const configId = billingConfigId;
  const methods = useForm({
    resolver: zodResolver(billingSchema),
    defaultValues,
  });

  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    fetchVendors();
  }, []);

  useEffect(() => {
    if (isEditMode) {
      fetchBillingConfig();
    }
  }, []);

  async function fetchBillingConfig() {
    try {
      const response =
        await billingService.getBillingConfigById(billingConfigId);

      reset(response.data.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchVendors() {
    try {
      const response = await vendorService.getVendors();

      setVendors(response.data.data);
    } catch (error) {
      console.error(error);
    }
  }

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  async function onSubmit(data) {
    console.log("Edit mode:", isEditMode);
    try {
      if (isEditMode) {
        await billingService.updateBillingConfig(billingConfigId, data);

        toast.success("Configuration updated.");
      } else {
        await billingService.createBillingConfig(data);

        toast.success("Configuration created.");
      }

      // navigate("/billing-config");
      navigate(-1);
    } catch (error) {
      console.error(error);

      toast.error("Operation failed.");
    }
  }
  function handleVendorChange(selectedVendorId) {
    const vendor = vendors.find((v) => v._id === selectedVendorId);

    if (!vendor) return;

    setValue("vendorId", vendor._id);

    setValue("vendorName", vendor.vendor.vendorName);
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}
      >
        {/* Vendor */}
        <div className={styles.formContainer}
        title="">
          <h2>Billing Configuration Form</h2>
          <Card title="Vendor" className={styles.formInputs}>
            <Select
              label="Vendor"
              {...register("vendorId")}
              onChange={(e) => handleVendorChange(e.target.value)}
            >
              <option value="">Select Vendor</option>

              {vendors.map((vendor) => (
                <option key={vendor._id} value={vendor._id}>
                  {vendor.vendor.vendorName}
                </option>
              ))}
            </Select>
          {/* </Card> */}

          {/* Billing */}
          {/* <Card title="Billing Settings" className={styles.formInputs}> */}
            <Select
              label="Currency"
              error={errors.currency?.message}
              {...register("currency")}
            >
              <option value="">Select Currency</option>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </Select>

            <Select
              label="Tax Type"
              error={errors.taxType?.message}
              {...register("taxType")}
            >
              <option value="">Select Tax Type</option>
              <option value="GST">GST</option>
              <option value="VAT">VAT</option>
              <option value="Sales Tax">Sales Tax</option>
            </Select>

            <Input
              label="Tax Percentage"
              type="number"
              placeholder="18"
              error={errors.taxPercentage?.message}
              {...register("taxPercentage")}
            />
          {/* </Card> */}

          {/* Invoice */}
          {/* <Card title="Invoice Configuration" className={styles.formInputs}> */}
            <Input
              label="Invoice Series"
              placeholder="DMT-2026"
              error={errors.invoiceSeries?.message}
              {...register("invoiceSeries")}
            />

            <Input
              label="Next Invoice Number"
              type="number"
              placeholder="1001"
              error={errors.nextInvoiceNumber?.message}
              {...register("nextInvoiceNumber")}
            />
          {/* </Card> */}

          {/* Payment */}

          {/* <Card title="Configuration Status" className={styles.formInputs}> */}
            <Select label="Status" {...register("status")}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </Select>
          {/* </Card> */}

          {/* Status */}
          {/* <Card title="Configuration" className={styles.formInputs}> */}
            <Input
              label="Effective From"
              type="date"
              error={errors.effectiveFrom?.message}
              {...register("effectiveFrom")}
            />

            <Select
              label="Status"
              error={errors.status?.message}
              {...register("status")}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </Select>
          </Card>
          <div className={styles.actions}>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
            <Button type="submit">Save Configuration</Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default BillingConfigForm;
