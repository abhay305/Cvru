import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;
  if (userInfo && userInfo.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (data) => API.post('/auth/register', data),
};

export const noticeAPI = {
  getAll: () => API.get('/notices'),
  create: (data) => API.post('/notices', data),
  delete: (id) => API.delete(`/notices/${id}`),
};

export const facultyAPI = {
  getAll: () => API.get('/faculty'),
};

export const subjectAPI = {
  getBySem: (sem) => API.get(`/subjects?sem=${sem}`),
};

export const deptAPI = {
  getAll: () => API.get('/departments'),
  // Fetches raw file data blobs directly from the backend stream response window
  downloadSyllabus: (code) => API.get(`/departments/download/${code}`, { responseType: 'blob' }),
};

export const placementAPI = {
  getAll: () => API.get('/placements'),
};

export default API;