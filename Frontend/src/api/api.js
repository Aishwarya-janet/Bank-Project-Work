import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  headers: {
    "Content-Type": "application/json"
  }
});

// 🔥 CRITICAL FIX
axiosInstance.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("access_token");

  console.log("🔐 INTERCEPTOR TOKEN:", token);

  if (token) {
    config.headers["Authorization"] = "Bearer " + token;
  }

  return config;
});

export default axiosInstance;