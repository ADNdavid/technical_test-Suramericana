import axios from 'axios';
import { getHttpErrorMessage } from '../utils/httpErrorMessage';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer TOKEN_STRING`;
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getHttpErrorMessage(error);
    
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
