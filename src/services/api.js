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
      const response = await api.get('/institutes');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institutes' };
    }
  },

  // Search institutes
  search: async (query) => {
    try {
      const response = await api.get(`/institutes/search?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to search institutes' };
    }
  },

  // Get institute by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/institutes/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute' };
    }
  },

  // Get institute by code
  getByCode: async (code) => {
    try {
      const response = await api.get(`/institutes/code/${code}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute' };
    }
  },

  // Get institute statistics
  getStats: async (id) => {
    try {
      const response = await api.get(`/institutes/${id}/stats`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch institute statistics' };
    }
  }
};

// Students API
export const studentsAPI = {
  // Get student dashboard
  getDashboard: async (userId) => {
    try {
      const response = await api.get(`/students/dashboard/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch dashboard' };
    }
  },

  // Get student profile
  getProfile: async (userId) => {
    try {
      const response = await api.get(`/students/profile/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch profile' };
    }
  },

  // Update student profile
  updateProfile: async (userId, profileData) => {
    try {
      const response = await api.put(`/students/profile/${userId}`, {
        rollNumber: profileData.rollNumber,
        dateOfBirth: profileData.dateOfBirth,
        gender: profileData.gender,
        address: profileData.address,
        emergencyContact: profileData.emergencyContact,
        emergencyPhone: profileData.emergencyPhone,
        interests: profileData.interests,
        skills: profileData.skills
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update profile' };
    }
  },

  // Get student courses
  getCourses: async (userId) => {
    try {
      const response = await api.get(`/students/courses/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch courses' };
    }
  },

  // Add student course
  addCourse: async (userId, courseData) => {
    try {
      const response = await api.post(`/students/courses/${userId}`, {
        courseName: courseData.courseName,
        courseType: courseData.courseType,
        instructor: courseData.instructor,
        startDate: courseData.startDate,
        endDate: courseData.endDate
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add course' };
    }
  },

  // Update course progress
  updateCourseProgress: async (courseId, progressData) => {
    try {
      const response = await api.put(`/students/courses/${courseId}/progress`, {
        progress: progressData.progress,
        status: progressData.status
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update course progress' };
    }
  },

  // Get student reports
  getReports: async (userId, type) => {
    try {
      const url = type ? `/students/reports/${userId}?type=${type}` : `/students/reports/${userId}`;
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch reports' };
    }
  },

  // Generate student report
  generateReport: async (userId, reportData) => {
    try {
      const response = await api.post(`/students/reports/${userId}`, {
        reportType: reportData.reportType,
        reportData: reportData.reportData,
        generatedBy: reportData.generatedBy || 'System'
      });
      return response.data;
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
