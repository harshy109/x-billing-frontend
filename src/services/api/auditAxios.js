import axios from "axios";
import { setupInterceptors } from "./interceptors";

const auditAxios = axios.create({
  baseURL:
    import.meta.env.VITE_AUDIT_API_BASE_URL || "http://localhost:4003/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

setupInterceptors(auditAxios);

export default auditAxios;