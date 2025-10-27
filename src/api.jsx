import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  withCredentials: true, // ✅ separate line, trailing comma allowed
});

export default api;
