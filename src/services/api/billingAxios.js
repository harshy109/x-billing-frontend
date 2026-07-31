import axios from "axios";
import { setupInterceptors } from "./interceptors";

const billingAxios = axios.create({
  baseURL:
    import.meta.env.VITE_BILLING_API_BASE_URL || "http://localhost:4002/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

setupInterceptors(billingAxios);

export default billingAxios;