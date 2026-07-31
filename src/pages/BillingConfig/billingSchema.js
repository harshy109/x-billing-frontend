import { z } from "zod";

export const billingSchema = z.object({
  vendorId: z.string().min(1, "Vendor is required"),

  vendorName: z.string().min(1, "Vendor is required"),

  currency: z.string().min(1, "Currency is required"),

  taxType: z.string().min(1, "Tax Type is required"),

  taxPercentage: z.coerce
    .number()
    .min(0)
    .max(100),

  invoiceSeries: z.string().min(1, "Invoice series is required"),

  nextInvoiceNumber: z.coerce
    .number()
    .min(1, "Next invoice number is required"),

  effectiveFrom: z.string().min(1, "Effective Date is required"),

  status: z.enum([
    "ACTIVE",
    "INACTIVE",
  ]),
});
