import axios from 'axios';
const API_URL = import.meta.env.API_BASE_URL;

const guestRequestHandler = axios.create({
    baseURL: "http://localhost:5000/api", // Adjust the base URL as needed
});

// guestRequestHandler.interceptors.request.use(
//     (config) => {
//         return config;
//     },
//     (error) => Promise.reject(error)
// );

export default guestRequestHandler;