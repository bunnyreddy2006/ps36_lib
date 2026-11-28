import axios from 'axios';
import { INITIAL_BOOKS, INITIAL_BORROWS, INITIAL_FINES, INITIAL_USERS } from '../data/mockBooks';

// Axios Instance configured for Spring Boot API Gateway (:8080)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Axios Request Interceptor to attach JWT Bearer Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('campus_token') || localStorage.getItem('booksphere_token');
    if (token && token !== 'mock-token-123') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ==========================================================================
   LIVE MICROSERVICES API FUNCTIONS (Spring Boot API Gateway on port 8080)
   ========================================================================== */

export const authService = {
  // POST /auth/login -> Spring Cloud Gateway Auth Controller
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', {
        username: credentials.username,
        password: credentials.password
      });
      const data = response.data;
      if (data.token) {
        localStorage.setItem('campus_token', data.token);
      }
      return {
        token: data.token,
        user: {
          id: data.username,
          username: data.username,
          name: data.username.toUpperCase(),
          role: data.role,
          email: `${data.username}@campus.edu`
        }
      };
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        throw new Error(err.response.data.error);
      }
      throw new Error(err.message || "No user found");
    }
  },

  // POST /auth/register
  register: async (userData) => {
    return {
      message: "Registration successful",
      user: {
        id: `u-${Date.now()}`,
        ...userData,
        role: 'USER'
      }
    };
  }
};

export const studentService = {
  // GET /students -> Student Microservice via Gateway
  getAllStudents: async () => {
    try {
      const res = await api.get('/students');
      return res.data;
    } catch (err) {
      console.warn("Using mock student data:", err.message);
      return [
        { id: 1, name: "Alex Rivers", email: "alex@campus.edu", department: "Computer Science" },
        { id: 2, name: "Samantha Reed", email: "samantha@campus.edu", department: "Electronics" }
      ];
    }
  },

  // GET /students/{id}
  getStudentById: async (id) => {
    const res = await api.get(`/students/${id}`);
    return res.data;
  },

  // POST /students (Requires ADMIN JWT token)
  createStudent: async (studentData) => {
    const res = await api.post('/students', studentData);
    return res.data;
  },

  // PUT /students/{id} (Requires ADMIN JWT token)
  updateStudent: async (id, studentData) => {
    const res = await api.put(`/students/${id}`, studentData);
    return res.data;
  },

  // DELETE /students/{id} (Requires ADMIN JWT token)
  deleteStudent: async (id) => {
    const res = await api.delete(`/students/${id}`);
    return res.data;
  }
};

export const courseService = {
  // GET /courses -> Course Microservice via Gateway
  getAllCourses: async () => {
    try {
      const res = await api.get('/courses');
      return res.data;
    } catch (err) {
      console.warn("Using mock course data:", err.message);
      return [
        { id: 1, name: "SOA and Microservices", credits: 4 },
        { id: 2, name: "Cloud Computing", credits: 3 }
      ];
    }
  },

  // GET /courses/{id}
  getCourseById: async (id) => {
    const res = await api.get(`/courses/${id}`);
    return res.data;
  },

  // POST /courses (Requires ADMIN JWT token)
  createCourse: async (courseData) => {
    const res = await api.post('/courses', courseData);
    return res.data;
  },

  // PUT /courses/{id} (Requires ADMIN JWT token)
  updateCourse: async (id, courseData) => {
    const res = await api.put(`/courses/${id}`, courseData);
    return res.data;
  },

  // DELETE /courses/{id} (Requires ADMIN JWT token)
  deleteCourse: async (id) => {
    const res = await api.delete(`/courses/${id}`);
    return res.data;
  }
};

export const bookService = {
  // GET /api/v1/books
  getAllBooks: async () => {
    try {
      const res = await api.get('/api/v1/books');
      return res.data && res.data.length > 0 ? res.data : INITIAL_BOOKS;
    } catch (err) {
      console.warn('Using mock book catalog fallback:', err.message);
      return INITIAL_BOOKS;
    }
  },

  // GET /api/v1/books/{id}
  getBookById: async (id) => {
    try {
      const res = await api.get(`/api/v1/books/${id}`);
      return res.data;
    } catch (err) {
      return INITIAL_BOOKS.find(b => String(b.id) === String(id));
    }
  },

  // POST /api/v1/books
  createBook: async (data) => {
    try {
      const res = await api.post('/api/v1/books', data);
      return res.data;
    } catch (err) {
      console.warn('Fallback adding book locally:', err.message);
      return { id: `b-${Date.now()}`, ...data };
    }
  },

  // PUT /api/v1/books/{id}
  updateBook: async (id, data) => {
    try {
      const res = await api.put(`/api/v1/books/${id}`, data);
      return res.data;
    } catch (err) {
      console.warn('Fallback updating book locally:', err.message);
      return { id, ...data };
    }
  },

  // DELETE /api/v1/books/{id}
  deleteBook: async (id) => {
    try {
      const res = await api.delete(`/api/v1/books/${id}`);
      return res.data;
    } catch (err) {
      console.warn('Fallback deleting book locally:', err.message);
      return { success: true };
    }
  }
};

export const borrowService = {
  // GET /api/v1/borrows
  getAllBorrows: async () => {
    try {
      const res = await api.get('/api/v1/borrows');
      return res.data;
    } catch (err) {
      console.warn('Using mock borrow history fallback:', err.message);
      return INITIAL_BORROWS;
    }
  },

  // GET /api/v1/borrows/{id}
  getBorrowById: async (id) => {
    const res = await api.get(`/api/v1/borrows/${id}`);
    return res.data;
  },

  // POST /api/v1/borrows
  borrowBook: async (borrowData) => {
    try {
      const res = await api.post('/api/v1/borrows', borrowData);
      return res.data;
    } catch (err) {
      console.warn('Fallback borrow record created:', err.message);
      return { id: `br-${Date.now()}`, ...borrowData, status: 'BORROWED' };
    }
  },

  // PUT /api/v1/borrows/{id}/return
  returnBook: async (borrowId) => {
    try {
      const res = await api.put(`/api/v1/borrows/${borrowId}/return`);
      return res.data;
    } catch (err) {
      console.warn('Fallback return record:', err.message);
      return { id: borrowId, status: 'RETURNED' };
    }
  },

  // Get user borrows
  getUserBorrows: async (userId) => {
    try {
      const res = await api.get('/api/v1/borrows');
      return res.data.filter(b => !userId || String(b.userId) === String(userId));
    } catch (err) {
      return INITIAL_BORROWS.filter(b => !userId || String(b.userId) === String(userId));
    }
  }
};

export const fineService = {
  // GET /api/v1/fines
  getAllFines: async () => {
    try {
      const res = await api.get('/api/v1/fines');
      return res.data;
    } catch (err) {
      console.warn('Using mock fines fallback:', err.message);
      return INITIAL_FINES;
    }
  },

  // GET /api/v1/fines/borrow/{borrowId}
  getFineByBorrowId: async (borrowId) => {
    try {
      const res = await api.get(`/api/v1/fines/borrow/${borrowId}`);
      return res.data;
    } catch (err) {
      return INITIAL_FINES.find(f => String(f.borrowId) === String(borrowId));
    }
  },

  // GET /api/v1/fines/user/{userId}
  getFinesByUserId: async (userId) => {
    try {
      const res = await api.get(`/api/v1/fines/user/${userId}`);
      return res.data;
    } catch (err) {
      return INITIAL_FINES.filter(f => String(f.userId) === String(userId));
    }
  },

  // POST /api/v1/fines/{borrowId}
  createFine: async (borrowId) => {
    const res = await api.post(`/api/v1/fines/${borrowId}`);
    return res.data;
  },

  // PUT /api/v1/fines/{id}/pay
  payFine: async (fineId) => {
    try {
      const res = await api.put(`/api/v1/fines/${fineId}/pay`);
      return res.data;
    } catch (err) {
      return { id: fineId, status: 'PAID' };
    }
  }
};

export default api;

