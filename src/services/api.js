import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const gamesAPI = {
  getAll: (params) => api.get('/games', { params }),
  getSports: () => api.get('/games/sports'),
  getLeagues: () => api.get('/games/leagues'),
};

export const favoritesAPI = {
  getAll: () => api.get('/favorites'),
  add: (gameId) => api.post(`/favorites/${gameId}`),
  remove: (gameId) => api.delete(`/favorites/${gameId}`),
};

export default api;