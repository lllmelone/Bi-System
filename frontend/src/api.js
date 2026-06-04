import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// 请求拦截器添加 token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (username, password) => api.post('/auth/login', { username, password });
export const executeQuery = (queryConfig) => api.post('/query', queryConfig);
export const saveReport = (report) => api.post('/report', report);
export const loadReports = () => api.get('/report');