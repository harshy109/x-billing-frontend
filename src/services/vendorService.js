import vendorApi from "./api/vendorAxios";
import { API_ENDPOINTS } from "./api/endpoints";

export const vendorService = {
  getVendors() {
    return vendorApi.get(API_ENDPOINTS.VENDORS.LIST);
  },

  getVendorById(id) {
    return vendorApi.get(API_ENDPOINTS.VENDORS.GET_BY_ID(id));
  },

  createVendor(data) {
    return vendorApi.post(API_ENDPOINTS.VENDORS.CREATE, data);
  },

  updateVendor(id, data) {
    return vendorApi.put(API_ENDPOINTS.VENDORS.UPDATE(id), data);
  },

  deleteVendor(id) {
    return vendorApi.delete(API_ENDPOINTS.VENDORS.DELETE(id));
  },
};