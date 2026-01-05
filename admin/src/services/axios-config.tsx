import axios, { AxiosResponse, AxiosError } from 'axios';
import { ResponseType } from 'types';
import { getValueFromLocalStorage, removeValueInLocalStorage } from 'utils/helper';
import { APP_ROUTES } from 'utils/app-config';

const axiosConfig = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Context-Type': 'application/json',
  },
});

import type { InternalAxiosRequestConfig } from 'axios';

axiosConfig.interceptors.request.use(
  function (request: InternalAxiosRequestConfig) {
    const access_token: string = getValueFromLocalStorage('access_token') || '';
    if (request.headers) {
      request.headers['Authorization'] = `Bearer ${access_token}`;
    }
    return request;
  },
  function (error: AxiosError) {
    // console.log(error);
    alert;
    return Promise.reject(error);
  },
);
axiosConfig.interceptors.response.use(
  function (response: AxiosResponse) {
    if (response && response.data) {
      return response.data;
    }
  },
  function (error: AxiosError<ResponseType>) {
    const errorData = error?.response?.data;
    
    // Handle Unauthenticated or Unauthorized errors
    if (errorData && (errorData.msg === 'Unauthenticated' || errorData.msg === 'Unauthorized' || errorData.status === 401)) {
      removeValueInLocalStorage('access_token');
      window.location.href = APP_ROUTES.LOGIN;
      return Promise.reject(errorData);
    }
    
    return Promise.reject(errorData || error);
  },
);

export default axiosConfig;
