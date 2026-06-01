import axios from 'axios';
import { getHttpErrorMessage } from '../utils/httpErrorMessage';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    
    if (config.url && config.url.includes('/auth/local')) {
      delete config.headers.Authorization;
      return config;
    }
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getHttpErrorMessage(error);
    
    if (error.response && error.response.status === 401 && !error.config.url.includes('/auth/local')) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
    
    error.friendlyMessage = message; 
    return Promise.reject(error);
  },
);

export const axiosInstanceProducts = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
});

axiosInstanceProducts.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getHttpErrorMessage(error);
    
    error.friendlyMessage = message; 
    return Promise.reject(error);
  },
);

export default axiosInstance;