import axios from 'axios';
import cookies from 'js-cookie';
const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерсептор для добавления токена авторизации
apiInstance.interceptors.request.use((config) => {
  const token = cookies.get('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${import.meta.env.VITE_API_TOKEN}`;
  }
  return config;
});

// Интерсептор для обработки ошибок
apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.message || 'Network error';
    return Promise.reject(new Error(errorMessage));
  },
);

export { apiInstance };
