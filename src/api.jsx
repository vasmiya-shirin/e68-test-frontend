import axios from "axios";
const apiurl=import.meta.env.VITE_API_KEY

const api = axios.create({
  baseURL: apiurl,
  withCredentials: true, // ✅ separate line, trailing comma allowed
});

export default api;
