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
    return Promise.reject({ ...error, friendlyMessage: message });
  },
);

export default axiosInstance;
