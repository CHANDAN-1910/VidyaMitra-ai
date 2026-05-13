import axios from "axios";

// =====================================
// BASE URL (DEV + PROD SAFE)
// =====================================
const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api"
});

// =====================================
// ATTACH JWT TOKEN AUTOMATICALLY
// =====================================
API.interceptors.request.use(
  (req) => {
    const token =
      localStorage.getItem("token");

    if (token) {
      req.headers.Authorization =
        `Bearer ${token}`;
    }

    return req;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// =====================================
// AUTH APIs
// =====================================
export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

// =====================================
// AI CHAT API
// =====================================
export const sendMessage = (data) =>
  API.post("/ai/chat", data);

// =====================================
// CHAT HISTORY
// =====================================
export const getChatHistory = (userId) =>
  API.get(`/chat/${userId}`);

// =====================================
// PDF UPLOAD
// =====================================
export const uploadPDF = (formData) =>
  API.post("/pdf/upload", formData, {
    headers: {
      "Content-Type":
        "multipart/form-data"
    }
  });

// =====================================
// IMAGE DOUBT SOLVER
// =====================================
export const solveImageDoubt = (formData) =>
  API.post("/image/solve", formData, {
    headers: {
      "Content-Type":
        "multipart/form-data"
    }
  });

// =====================================
// EXPORT INSTANCE (optional use)
// =====================================
export default API;