import api from "./api/billingAxios.js";
import { API_ENDPOINTS } from "./api/endpoints";

export const billingService = {
  getBillings() {
    return api.get(API_ENDPOINTS.BILLINGS.LIST);
  },

  getBillingById(id) {
    return api.get(API_ENDPOINTS.BILLINGS.GET_BY_ID(id));
  },

  getBillingByVendorId(vendorId) {
    return api.get(API_ENDPOINTS.BILLINGS.GET_BY_VENDOR_ID(vendorId));
  },

  createBilling(data) {
    return api.post(API_ENDPOINTS.BILLINGS.CREATE, data);
  },

  updateBilling(id, data) {
    return api.put(API_ENDPOINTS.BILLINGS.UPDATE(id), data);
  },

  deleteBilling(id) {
    return api.delete(API_ENDPOINTS.BILLINGS.DELETE(id));
  },
};
