import axios from "axios";

// ======================================
// BASE API INSTANCE (PRODUCTION READY)
// ======================================

const API = axios.create({
  baseURL: "https://your-backend.onrender.com/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

// ======================================
// REQUEST INTERCEPTOR (AUTO ATTACH TOKEN)
// ======================================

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

// ======================================
// RESPONSE INTERCEPTOR (GLOBAL ERROR HANDLING)
// ======================================

API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {

    if (error.response?.status === 401) {
      console.log("Unauthorized - Redirecting...");
      // optional: logout user
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

// ======================================
// API FUNCTIONS (FEATURE MODULES)
// ======================================

// 📚 SYLLABUS
export const getChapters =
  (className, subject) => {
    return API.get(
      `/syllabus/${className}/${subject}`
    );
  };

// 🧠 EXAM GENERATION
export const generateExam =
  (data) => {
    return API.post(
      `/exam/generate`,
      data
    );
  };

// 📝 SUBMIT EXAM
export const submitExam =
  (data) => {
    return API.post(
      `/exam/submit`,
      data
    );
  };

// 🏫 SCHOOL DASHBOARD
export const getSchoolDashboard =
  (schoolId) => {
    return API.get(
      `/school/dashboard/${schoolId}`
    );
  };

// 🤖 AI TUTOR
export const askAI =
  (message) => {
    return API.post(
      `/ai/tutor`,
      { message }
    );
  };

// 📦 OFFLINE SYNC
export const syncOfflineData =
  (data) => {
    return API.post(
      `/sync/offline`,
      data
    );
  };

// 💰 PAYMENT
export const createPayment =
  (plan) => {
    return API.post(
      `/payment/create`,
      { plan }
    );
  };

// ======================================
// EXPORT INSTANCE (OPTIONAL USE)
// ======================================

export default API;