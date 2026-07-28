export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
  },

  VENDORS: {
    LIST: "/vendors",
    CREATE: "/vendors",
    GET_BY_ID: (id) => `/vendors/${id}`,
    UPDATE: (id) => `/vendors/${id}`,
    DELETE: (id) => `/vendors/${id}`,
  },

  BILLINGS: {
    LIST: "/billings",
    CREATE: "/billings",
    GET_BY_ID: (id) => `/billings/${id}`,
    GET_BY_VENDOR_ID: (vendorId) => `/billings/vendor/${vendorId}`,
    UPDATE: (id) => `/billings/${id}`,
    DELETE: (id) => `/billings/${id}`,
  },
};
