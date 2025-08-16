// utils/authRequestHandler.js
import axios from "axios";
const API_URL = import.meta.env.API_BASE_URL;
// console.log(API_URL);

const authRequestHandler = axios.create({
  baseURL: "http://localhost:5000/api", // Adjust the base URL as needed
});

// Attach token automatically
authRequestHandler.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // adjust if stored differently
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default authRequestHandler;
