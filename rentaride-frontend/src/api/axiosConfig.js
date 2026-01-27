
// ==================== src/api/axiosConfig.js ====================
import axios from 'axios';
import { getToken, clearAuth } from '../utils/auth';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor - Attach JWT Token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor - Handle Errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      
      // Unauthorized - Token expired or invalid
      if (status === 401) {
        clearAuth();
        window.location.href = '/login';
      }
      
      // Forbidden - Insufficient permissions
      if (status === 403) {
        alert('You do not have permission to perform this action.');
      }
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;
