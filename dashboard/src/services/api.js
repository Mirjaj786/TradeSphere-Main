import axios from "axios";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

const api = axios.create({
  baseURL: APIBASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
