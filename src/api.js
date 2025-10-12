import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // 👈 backend URL (update if different)
});

export default api;
