import { useEffect, useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Select } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import {Input, Button} from "../../components/ui";

import {billingSchema} from "./billingSchema";
import {billingService} from "../../services/billingService";
import {vendorService} from "../../services/vendorService";
import styles from "./Billing.module.css";

const billingTypeOptions = [
  {
    label: "Prepaid",
    value: "PREPAID",
  },
  {
    label: "Postpaid",
    value: "POSTPAID",
  },
];

const currencyOptions = [
  {
    label: "INR",
    value: "INR",
  },
  {
    label: "USD",
    value: "USD",
  },
];

const paymentTermOptions = [
  {
    label: "7 Days",
    value: 7,
  },
  {
    label: "15 Days",
    value: 15,
  },
  {
    label: "30 Days",
    value: 30,
  },
  {
    label: "45 Days",
    value: 45,
  },
  {
    label: "60 Days",
    value: 60,
  },
];

const statusOptions = [
  {
    label: "Active",
    value: "ACTIVE",
  },
  {
    label: "Inactive",
    value: "INACTIVE",
  },
];

export default function BillingForm({
  mode = "admin", // admin | vendor

  vendor = null,

  billing = null,

  onSuccess,

  onCancel,

  redirectTo = "/billing",
}) {
  const navigate = useNavigate();
  const { id } = useParams();

  const isVendorMode = mode === "vendor";

  const [loading, setLoading] = useState(false);
  const [loadingBilling, setLoadingBilling] = useState(false);

  const [vendors, setVendors] = useState([]);
  const [loadedBilling, setLoadedBilling] = useState(null);
  const billingRecord = billing || loadedBilling;

  const {
    control,

    register,

    handleSubmit,

    reset,

    formState: { errors },
  } = useForm({
    resolver: zodResolver(billingSchema),

    defaultValues: {
      vendorId: vendor?._id || "",

      billingType: "PREPAID",

      currency: "INR",

      paymentTerms: 30,

      taxPercentage: 18,

      invoicePrefix: "INV",

      invoiceSequence: 1001,

      status: "ACTIVE",
    },
  });

  useEffect(() => {
    if (billingRecord) {
      reset({
        vendorId: billingRecord.vendorId?._id || billingRecord.vendorId,

        billingType: billingRecord.billingType,

        currency: billingRecord.currency,

        paymentTerms: billingRecord.paymentTerms,

        taxPercentage: billingRecord.taxPercentage,

        invoicePrefix: billingRecord.invoicePrefix,

        invoiceSequence: billingRecord.invoiceSequence,

        status: billingRecord.status,
      });
    }
  }, [billingRecord, reset]);

  useEffect(() => {
    if (isVendorMode) return;

    loadVendors();
  }, [isVendorMode]);

  useEffect(() => {
    if (!id || billing) return;

    loadBilling(id);
  }, [id, billing]);

  async function loadBilling(billingId) {
    try {
      setLoadingBilling(true);

      const response = await billingService.getBillingById(billingId);
      setLoadedBilling(response?.data?.data ?? null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBilling(false);
    }
  }

  async function loadVendors() {
    try {
      const response = await vendorService.getVendors();
      const vendorList = response?.data?.data ?? [];

      const options = vendorList.map((item) => {
        const vendorDetails = item.vendor || item;

        return {
          label: `${vendorDetails.vendorCode} - ${vendorDetails.vendorName}`,
          value: item._id,
        };
      });

      setVendors(options);
    } catch (err) {
      console.error(err);
    }
  }

  const selectedVendor = useMemo(() => {
    if (!vendor) return "";

    const vendorDetails = vendor.vendor || vendor;

    return `${vendorDetails.vendorCode} - ${vendorDetails.vendorName}`;
  }, [vendor]);

  async function onSubmit(data) {
    try {
      setLoading(true);

      const payload = {
        vendorId: isVendorMode ? vendor._id : data.vendorId,

        billingType: data.billingType,

        currency: data.currency,

        paymentTerms: Number(data.paymentTerms),

        taxPercentage: Number(data.taxPercentage),

        invoicePrefix: data.invoicePrefix,

        invoiceSequence: Number(data.invoiceSequence),

        status: data.status,
      };

      if (billingRecord) {
        await billingService.updateBilling(billingRecord._id, payload);
      } else {
        await billingService.createBilling(payload);
      }

      onSuccess?.();

      if (redirectTo) {
        navigate(redirectTo);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }
  if (loadingBilling) {
    return <p>Loading billing configuration...</p>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.form}>

        {/* Vendor */}

        {isVendorMode ? (
          <div className={styles.field}>
            <label>Vendor</label>

            <Input
              value={selectedVendor}
              disabled
            />
          </div>
        ) : (
          <div className={styles.field}>
            <label>Vendor</label>

            <Controller
              control={control}
              name="vendorId"
              render={({ field }) => (
                <Select
                  value={field.value || undefined}
                  options={vendors}
                  placeholder="Search vendor by code or name"
                  showSearch
                  optionFilterProp="label"
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  style={{ width: "100%" }}
                  status={errors.vendorId ? "error" : undefined}
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
              )}
            />

            {errors.vendorId && (
              <small className={styles.errorText}>
                {errors.vendorId.message}
              </small>
            )}
          </div>
        )}

        {/* Billing Type */}

        <div className={styles.field}>
          <label>Billing Type</label>

          <Controller
            control={control}
            name="billingType"
            render={({ field }) => (
              <Select
                value={field.value}
                options={billingTypeOptions}
                onChange={field.onChange}
                onBlur={field.onBlur}
                style={{ width: "100%" }}
                status={errors.billingType ? "error" : undefined}
              />
            )}
          />

          {errors.billingType && (
            <small className={styles.errorText}>
              {errors.billingType.message}
            </small>
          )}
        </div>

        {/* Currency */}

        <div className={styles.field}>
          <label>Currency</label>

          <Controller
            control={control}
            name="currency"
            render={({ field }) => (
              <Select
                value={field.value}
                options={currencyOptions}
                onChange={field.onChange}
                onBlur={field.onBlur}
                style={{ width: "100%" }}
                status={errors.currency ? "error" : undefined}
              />
            )}
          />

          {errors.currency && (
            <small className={styles.errorText}>
              {errors.currency.message}
            </small>
          )}
        </div>

        {/* Payment Terms */}

        <div className={styles.field}>
          <label>Payment Terms</label>

          <Controller
            control={control}
            name="paymentTerms"
            render={({ field }) => (
              <Select
                value={field.value}
                options={paymentTermOptions}
                onChange={field.onChange}
                onBlur={field.onBlur}
                style={{ width: "100%" }}
                status={errors.paymentTerms ? "error" : undefined}
              />
            )}
          />

          {errors.paymentTerms && (
            <small className={styles.errorText}>
              {errors.paymentTerms.message}
            </small>
          )}
        </div>

        {/* Tax */}

        <div className={styles.field}>
          <label>Tax Percentage</label>

          <Input
            type="number"
            placeholder="18"
            {...register("taxPercentage", {
              valueAsNumber: true,
            })}
          />

          {errors.taxPercentage && (
            <small className={styles.errorText}>
              {errors.taxPercentage.message}
            </small>
          )}
        </div>

        {/* Invoice Prefix */}

        <div className={styles.field}>
          <label>Invoice Prefix</label>

          <Input
            placeholder="INV"
            {...register("invoicePrefix")}
          />

          {errors.invoicePrefix && (
            <small className={styles.errorText}>
              {errors.invoicePrefix.message}
            </small>
          )}
        </div>

        {/* Invoice Sequence */}

        <div className={styles.field}>
          <label>Invoice Sequence</label>

          <Input
            type="number"
            {...register("invoiceSequence", {
              valueAsNumber: true,
            })}
          />

          {errors.invoiceSequence && (
            <small className={styles.errorText}>
              {errors.invoiceSequence.message}
            </small>
          )}
        </div>

        {/* Status */}

        <div className={styles.field}>
          <label>Status</label>

          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select
                value={field.value}
                options={statusOptions}
                  onChange={field.onChange}
                onBlur={field.onBlur}
                style={{ width: "100%" }}
                status={errors.status ? "error" : undefined}
                />
              )}
            />

          {errors.status && (
            <small className={styles.errorText}>
              {errors.status.message}
            </small>
          )}
        </div>

      </div>

      <div className={styles.formActions}>

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel || (() => navigate(-1))}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : billingRecord
            ? "Update Billing"
            : "Create Billing"}
        </Button>

      </div>
    </form>
  );
}
