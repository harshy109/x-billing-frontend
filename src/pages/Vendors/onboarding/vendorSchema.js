import { z } from "zod";

export const vendorSchema = z.object({
  vendor: z.object({
    vendorName: z.string().min(1, "Vendor Name is required").max(30, "Vendor Name must be 30 characters or less."),
    vendorCode: z.string().min(1, "Vendor Code is required"),
    businessType: z.string().min(1, "Business Type is required"),
    country: z.string().min(1, "Country is required"),
    timezone: z.string().min(1, "Timezone is required"),
    currency: z.string().min(1, "Currency is required"),
  }),

  organization: z.object({
    organizationName: z.string().min(1, "Organization Name is required"),
    organizationCode: z.string().min(1, "Organization Code is required"),
    gstNumber: z.string().min(1, "GST Number is required"),
    panNumber: z.string().min(1, "PAN Number is required"),
    email: z.email("Invalid email"),
    phone: z.string().min(10, "Invalid phone number"),
    addressLine1: z.string().min(1, "Address Line 1 is required"),
    addressLine2: z.string(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    website: z.string(),
  }),

  admin: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.email(),
    phone: z.string().min(10),
    employeeId: z.string().min(1),
    designation: z.string().min(1),
  }),
});