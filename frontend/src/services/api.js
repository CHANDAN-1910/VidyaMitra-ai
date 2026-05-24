import axios from "axios";

// =====================================================
// BASE URL
// =====================================================
const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

// =====================================================
// AXIOS INSTANCE
// =====================================================
const API = axios.create({

  baseURL: BASE_URL,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json"
  },

  timeout: 30000

});

// =====================================================
// REQUEST INTERCEPTOR
// AUTO ATTACH JWT TOKEN
// =====================================================
API.interceptors.request.use(

  (config) => {

    const token =
      localStorage.getItem("token");

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);

// =====================================================
// RESPONSE INTERCEPTOR
// GLOBAL ERROR HANDLING
// =====================================================
API.interceptors.response.use(

  (response) => response,

  (error) => {

    const status =
      error?.response?.status;

    // =====================================
    // UNAUTHORIZED
    // =====================================
    if (status === 401) {

      console.log(
        "❌ Unauthorized access"
      );

      // OPTIONAL AUTO LOGOUT
      // localStorage.removeItem("token");
      // window.location.href = "/login";

    }

    // =====================================
    // SERVER ERROR
    // =====================================
    if (status === 500) {

      console.log(
        "❌ Internal server error"
      );

    }

    // =====================================
    // REQUEST TIMEOUT
    // =====================================
    if (
      error.code === "ECONNABORTED"
    ) {

      console.log(
        "❌ Request timeout"
      );

    }

    return Promise.reject(error);

  }

);

// =====================================================
// AUTH APIs
// =====================================================
export const registerUser =
  (data) =>
    API.post(
      "/auth/register",
      data
    );

export const loginUser =
  (data) =>
    API.post(
      "/auth/login",
      data
    );

export const getCurrentUser =
  () =>
    API.get("/auth/me");

// =====================================================
// AI APIs
// =====================================================
export const sendMessage =
  (data) =>
    API.post(
      "/ai/chat",
      data
    );

export const askTutorAI =
  (data) =>
    API.post(
      "/ai/tutor",
      data
    );

export const generateQuiz =
  (data) =>
    API.post(
      "/ai/quiz",
      data
    );

export const askAI =
  (data) =>
    API.post(
      "/ai/ask",
      data
    );

// =====================================================
// CHAT APIs
// =====================================================
export const getChatHistory =
  (userId) =>
    API.get(
      `/chat/${userId}`
    );

// =====================================================
// PDF APIs
// =====================================================
export const uploadPDF =
  (formData) =>
    API.post(
      "/pdf/upload",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data"
        }
      }
    );

// =====================================================
// IMAGE AI APIs
// =====================================================
export const solveImageDoubt =
  (formData) =>
    API.post(
      "/image/solve",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data"
        }
      }
    );

// =====================================================
// EXAM APIs
// =====================================================
export const generateExam =
  (data) =>
    API.post(
      "/exam/generate",
      data
    );

export const submitExam =
  (data) =>
    API.post(
      "/exam/submit",
      data
    );

// =====================================================
// ADMIN APIs
// =====================================================
export const getAdminStats =
  () =>
    API.get(
      "/admin/stats"
    );

export const getAIAnalytics =
  () =>
    API.get(
      "/admin/ai-analytics"
    );

// =====================================================
// PAYMENT APIs
// =====================================================
export const createCheckout =
  (plan) =>
    API.post(
      "/payment/create-checkout",
      {
        plan
      }
    );

export const verifyPayment =
  (data) =>
    API.post(
      "/payment/verify",
      data
    );

// =====================================================
// CLASSROOM APIs
// =====================================================
export const createClassroom =
  (data) =>
    API.post(
      "/classroom/create",
      data
    );

export const getClassrooms =
  () =>
    API.get(
      "/classroom/all"
    );

// =====================================================
// NOTIFICATION APIs
// =====================================================
export const getNotifications =
  () =>
    API.get(
      "/notifications"
    );

// =====================================================
// TEACHER TRAINING APIs
// =====================================================
export const getTrainingCourses =
  () =>
    API.get(
      "/teacher-training/courses"
    );

export const generateLessonPlan =
  (data) =>
    API.post(
      "/teacher-training/lesson-plan",
      data
    );

// =====================================================
// GOVERNMENT APIs
// =====================================================
export const generateDistrictReport =
  (data) =>
    API.post(
      "/government/report",
      data
    );

// =====================================================
// NATIONAL APIs
// =====================================================
export const getNationalAnalytics =
  () =>
    API.get(
      "/national/analytics"
    );

export const translateContent =
  (data) =>
    API.post(
      "/national/translate",
      data
    );

// =====================================================
// INVESTOR APIs
// =====================================================
export const getInvestorMetrics =
  () =>
    API.get(
      "/investor/metrics"
    );

export const getRevenueAnalytics =
  () =>
    API.get(
      "/investor/revenue"
    );

// =====================================================
// ENTERPRISE APIs
// =====================================================
export const getOrganizations =
  () =>
    API.get(
      "/enterprise/organizations"
    );

// =====================================================
// GLOBAL APIs
// =====================================================
export const getCountries =
  () =>
    API.get(
      "/global/countries"
    );

// =====================================================
// HEALTH CHECK API
// =====================================================
export const checkHealth =
  () =>
    API.get(
      "/health"
    );

// =====================================================
// EXPORT AXIOS INSTANCE
// =====================================================
export default API;