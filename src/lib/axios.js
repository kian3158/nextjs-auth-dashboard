import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true, // allow cookies (httpOnly JWT from NextAuth)
});

export default api;
