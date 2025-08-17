import axios from "axios";
import BASE_URL from "../utils/config";

const authRequestHandler = axios.create({
  baseURL:`${BASE_URL}api`,
});

authRequestHandler.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default authRequestHandler;
