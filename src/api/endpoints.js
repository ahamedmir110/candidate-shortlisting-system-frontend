import api from './client.js';

/** Every call of the Candidate Shortlisting API. Each returns { success, message, data }. */
export const auth = {
  csrf: () => api.get('/auth/csrf'),
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (body) => api.post('/auth/register', body), // { name, email, password } -> RECRUITER
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/users/me'),
};

export const candidates = {
  list: () => api.get('/candidates'),
  get: (id) => api.get(`/candidates/${id}`),
  create: (body) => api.post('/candidates', body), // RECRUITER only
  setStatus: (id, status) => api.patch(`/candidates/${id}/status`, { status }), // RECRUITER only
};
