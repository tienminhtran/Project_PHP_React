import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:81/", // URL backend PHP
  withCredentials: true // gửi cookie session
});

export default api;
