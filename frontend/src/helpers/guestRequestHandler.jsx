import axios from 'axios';

const guestRequestHandler = axios.create({
    baseURL: "http://localhost:5000",
});

// guestRequestHandler.interceptors.request.use(
//     (config) => {
//         return config;
//     },
//     (error) => Promise.reject(error)
// );

export default guestRequestHandler;