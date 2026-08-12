import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000", // Change if your backend uses another port
  timeout: 60000,
});

export default api;