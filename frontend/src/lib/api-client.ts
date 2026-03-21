import axios from "axios";

const apiBaseUrl = "/api";

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const isApiConfigured = Boolean(process.env.NEXT_PUBLIC_API_URL);
