import axios, { InternalAxiosRequestConfig } from 'axios';

interface RefreshTokenResponse {
  data: {
    token: string;
  };
}

interface ApiErrorResponse {
  msg?: string;
}

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
