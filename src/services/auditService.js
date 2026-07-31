import auditApi from "./api/auditAxios";

export const auditService = {
  getAuditLogs(params = {}) {
    return auditApi.get("/audit", { params });
  },

  getAuditLogById(id) {
    return auditApi.get(`/audit/${id}`);
  },
};