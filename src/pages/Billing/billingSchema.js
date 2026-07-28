import { z } from "zod";

export const billingSchema = z.object({
  vendorId: z.string().min(1, "Vendor ID is required"),
  billingType: z.string().min(1, "Billing Type is required"),
  currency: z.string().min(1, "Currency is required"),
  paymentTerms: z
    .number({
      invalid_type_error: "Payment Terms is required",
    })
    .int("Payment Terms must be a whole number")
    .min(1, "Payment Terms must be at least 1"),
  taxPercentage: z
    .number({
      invalid_type_error: "Tax Percentage is required",
    })
    .min(0, "Tax Percentage must be at least 0")
    .max(100, "Tax Percentage must be 100 or less"),
  invoicePrefix: z.string().min(1, "Invoice Prefix is required"),
  invoiceSequence: z
    .number({
      invalid_type_error: "Invoice Sequence is required",
    })
    .int("Invoice Sequence must be a whole number")
    .min(1, "Invoice Sequence must be at least 1"),
  status: z.string().min(1, "Status is required"),
});
