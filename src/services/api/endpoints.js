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
};