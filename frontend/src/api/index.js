import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login',    data),
  me:       ()     => api.get('/auth/me'),
};

// ─── Monasteries ─────────────────────────────────────────────────────────────
export const monasteriesAPI = {
  getAll:  (params) => api.get('/monasteries', { params }),
  getOne:  (id)     => api.get(`/monasteries/${id}`),
  create:  (data)   => api.post('/monasteries', data),
  update:  (id, data) => api.put(`/monasteries/${id}`, data),
  remove:  (id)     => api.delete(`/monasteries/${id}`),
};

// ─── Reviews ─────────────────────────────────────────────────────────────────
export const reviewsAPI = {
  get:    (monasteryId) => api.get(`/reviews/${monasteryId}`),
  add:    (monasteryId, data) => api.post(`/reviews/${monasteryId}`, data),
  remove: (id) => api.delete(`/reviews/${id}`),
};

// ─── Favourites ──────────────────────────────────────────────────────────────
export const favouritesAPI = {
  get:    () => api.get('/favourites'),
  add:    (id) => api.post(`/favourites/${id}`),
  remove: (id) => api.delete(`/favourites/${id}`),
};

export default api;
