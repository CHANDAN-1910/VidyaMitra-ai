import axios from "axios";

const API =
  "https://your-backend-url.com/api";

export const generateExam =
  (data) => {
    return axios.post(
      `${API}/exam/generate`,
      data
    );
  };

export const submitExam =
  (data) => {
    return axios.post(
      `${API}/exam/submit`,
      data
    );
  };