import axios from "axios";
import { setupInterceptors } from "./interceptors";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

setupInterceptors(api);

export default api;