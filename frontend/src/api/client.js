import axios from "axios";

// During local dev, Vite's proxy (see vite.config.js) forwards /api to the
// Express backend, so no base URL is needed. Set VITE_API_BASE_URL if you
// deploy the backend on a different host.
const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("mf_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default client;
