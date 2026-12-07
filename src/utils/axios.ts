import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_GATEWAY_HTTP_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: unknown) => {
    return Promise.reject(error);
  },
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: unknown) => {
    // We'll handle response errors here.
    return Promise.reject(error);
  },
);

export default axiosInstance;
