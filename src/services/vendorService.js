import api from "./api/axios";
import { API_ENDPOINTS } from "./api/endpoints";

export const vendorService = {
  getVendors() {
    return api.get(API_ENDPOINTS.VENDORS.LIST);
  },

  getVendorById(id) {
    return api.get(API_ENDPOINTS.VENDORS.GET_BY_ID(id));
  },

  createVendor(data) {
    return api.post(API_ENDPOINTS.VENDORS.CREATE, data);
  },

  updateVendor(id, data) {
    return api.put(API_ENDPOINTS.VENDORS.UPDATE(id), data);
  },

  deleteVendor(id) {
    return api.delete(API_ENDPOINTS.VENDORS.DELETE(id));
  },
};