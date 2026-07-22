import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");

    console.log("================================");
    console.log("API Request:", config.url);
    console.log("Stored Token:", token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Authorization Header Added");
    } else {
      console.log("No Token Found");
    }

    console.log("Headers:", config.headers);
    console.log("================================");

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    console.log("Response Success:", response.data);
    return response;
  },
  (error) => {
    console.log("Response Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;