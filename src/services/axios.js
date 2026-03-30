import axios from "axios";

const api = axios.create({
    baseURL: "https://pantryscan-backend.onrender.com/api",
    withCredentials:true
});

export default api;