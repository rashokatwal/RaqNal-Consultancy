import axios from 'axios';

const authUserRequest = axios.create({
    baseURL: "http://localhost:5000",
});

authUserRequest.interceptors.request.use(
    (config) => {
        // config.headers["token"] = JSON.parse(localStorage.getItem("user")).token;
        return config;
    },
    (error) => Promise.reject(error)
);

export default authUserRequest;