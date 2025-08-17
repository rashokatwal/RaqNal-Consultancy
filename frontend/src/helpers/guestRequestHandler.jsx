import axios from 'axios';
import BASE_URL from "../utils/config";

const guestRequestHandler = axios.create({
    baseURL:`${BASE_URL}api`,
});

export default guestRequestHandler;