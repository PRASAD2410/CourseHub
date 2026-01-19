import axios from 'axios';

const API_URL = 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to headers if it exists
api.interceptors.request.use((config) => {
  const userToken = localStorage.getItem('userToken');
  const adminToken = localStorage.getItem('adminToken');
  
  if (userToken) {
    config.headers.token = userToken;
  } else if (adminToken) {
    config.headers.token = adminToken;
  }
  
  return config;
});

export const userAPI = {
  signup: (email, password, firstName, lastName) =>
    api.post('/user/signup', { email, password, firstName, lastName }),
  
  signin: (email, password) =>
    api.post('/user/signin', { email, password }),
  
  getPurchases: () =>
    api.get('/user/purchases'),
};

export const adminAPI = {
  signup: (email, password, firstName, lastName) =>
    api.post('/admin/signup', { email, password, firstName, lastName }),
  
  signin: (email, password) =>
    api.post('/admin/signin', { email, password }),
  
  createCourse: (title, description, price, imageUrl) =>
    api.post('/admin/courses', { title, description, price, imageUrl }),
  
  updateCourse: (courseId, title, description, price, imageUrl) =>
    api.put('/admin/courses', { courseId, title, description, price, imageUrl }),
  
  getAdminCourses: () =>
    api.get('/admin/courses/bulk'),
};

export const courseAPI = {
  getAllCourses: () =>
    api.get('/courses/preview'),
  
  purchaseCourse: (courseId) =>
    api.post('/courses/user/purchases', { courseId }),
};

export default api;
