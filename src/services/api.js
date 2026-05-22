// API Service for SOTDA Frontend
import axios from 'axios';

// Base API configuration - use proxy through Vite
const API_BASE_URL = '/api';

// API Utilities
export const apiUtils = {
  // Token management
  getToken: () => localStorage.getItem('authToken'),
  setToken: (token) => localStorage.setItem('authToken', token),
  clearToken: () => localStorage.removeItem('authToken'),
  
  // User management
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },
  setCurrentUser: (user) => localStorage.setItem('currentUser', JSON.stringify(user)),
  clearCurrentUser: () => localStorage.removeItem('currentUser'),
  
  // Clear all auth data
  clearAuth: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  }
};

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  // Register user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', {
        email: userData.email,
        password: userData.password,
        fullName: userData.fullName,
        phone: userData.phone,
        instituteCode: userData.instituteCode,
        rollNumber: userData.rollNumber,
        class: userData.class,
        section: userData.section || ''
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', {
        email: credentials.email,
        password: credentials.password
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' };
    }
  },

  // Verify token
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Token verification failed' };
    }
  },

  // Logout
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
    }
  },
};

// Institutes API
export const institutesAPI = {
  // Get all institutes
  getAll: async () => {
    try {
      const response = await api.get('/institute');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institutes' };
    }
  },

  // Search institutes (not implemented in backend yet)
  search: async (query) => {
    try {
      const response = await api.get('/institute');
      const institutes = response.data;
      return institutes.filter(institute => 
        institute.name.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      throw error.response?.data || { message: 'Failed to search institutes' };
    }
  },

  // Get institute by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/institute/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute' };
    }
  },

  // Get institute by code (not implemented in backend yet)
  getByCode: async (code) => {
    try {
      const response = await api.get('/institute');
      const institutes = response.data;
      return institutes.find(institute => 
        institute.name.toLowerCase().includes(code.toLowerCase())
      );
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute' };
    }
  },

  // Get institute statistics
  getStats: async (id) => {
    try {
      const response = await api.get(`/institute/${id}/stats`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute statistics' };
    }
  },

  // Add new institute
  add: async (instituteData) => {
    try {
      const response = await api.post('/institute', instituteData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add institute' };
    }
  },

  // Update institute
  update: async (id, instituteData) => {
    try {
      const response = await api.put(`/institute/${id}`, instituteData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update institute' };
    }
  },

  // Delete institute
  delete: async (id) => {
    try {
      const response = await api.delete(`/institute/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete institute' };
    }
  },

  // Get students by institute
  getStudents: async (id) => {
    try {
      const response = await api.get(`/institute/${id}/students`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute students' };
    }
  }
};

// Students API
export const studentsAPI = {
  // Get student by coupon code
  getByCouponCode: async (couponCode) => {
    try {
      const response = await api.get(`/student/${couponCode}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch student' };
    }
  },

  // Add new student
  add: async (studentData) => {
    try {
      const response = await api.post('/student', studentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add student' };
    }
  },

  // Update student
  update: async (couponCode, studentData) => {
    try {
      const response = await api.put(`/student/${couponCode}`, studentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update student' };
    }
  },

  // Get all students (not implemented in backend yet)
  getAll: async () => {
    try {
      // This would need to be implemented in the backend
      throw { message: 'Get all students not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch students' };
    }
  },

  // Get student dashboard (placeholder - not implemented in backend)
  getDashboard: async (userId) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Dashboard requested for user: ${userId}`);
      throw { message: 'Student dashboard not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch dashboard' };
    }
  },

  // Get student profile (placeholder - not implemented in backend)
  getProfile: async (userId) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Profile requested for user: ${userId}`);
      throw { message: 'Student profile not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch profile' };
    }
  },

  // Update student profile (placeholder - not implemented in backend)
  updateProfile: async (userId, profileData) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Profile update requested for user: ${userId}`, profileData);
      throw { message: 'Update student profile not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update profile' };
    }
  },

  // Get student courses (placeholder - not implemented in backend)
  getCourses: async (userId) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Courses requested for user: ${userId}`);
      throw { message: 'Student courses not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch courses' };
    }
  },

  // Add student course (placeholder - not implemented in backend)
  addCourse: async (userId, courseData) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Course addition requested for user: ${userId}`, courseData);
      throw { message: 'Add student course not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add course' };
    }
  },

  // Get student reports (placeholder - not implemented in backend)
  getReports: async (userId, type) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Reports requested for user: ${userId}, type: ${type}`);
      throw { message: 'Student reports not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch reports' };
    }
  },

  // Generate student report (placeholder - not implemented in backend)
  generateReport: async (userId, reportData) => {
    try {
      // This would need to be implemented in the backend
      console.log(`Report generation requested for user: ${userId}`, reportData);
      throw { message: 'Generate student report not implemented yet' };
    } catch (error) {
      throw error.response?.data || { message: 'Failed to generate report' };
    }
  }
};

// Users API
export const usersAPI = {
  // Get all users (Admin only)
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/users', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch users' };
    }
  },

  // Get user by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user' };
    }
  },

  // Update user
  update: async (id, userData) => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update user' };
    }
  },

  // Delete user (Soft delete)
  delete: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete user' };
    }
  },

  // Get user statistics
  getStats: async () => {
    try {
      const response = await api.get('/users/stats/overview');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch user statistics' };
    }
  },

  // Search users
  search: async (query, limit = 10) => {
    try {
      const response = await api.get(`/users/search/${encodeURIComponent(query)}?limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to search users' };
    }
  },
};

// Additional utility functions for apiUtils
apiUtils.handleError = (error) => {
  console.error('API Error:', error);
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};

apiUtils.isAuthenticated = () => {
  return !!apiUtils.getToken();
};

export default api;
