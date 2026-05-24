import axios from "axios";

const API =
  "https://your-backend-url.com/api";

export const getChapters =
  (className, subject) => {
    return axios.get(
      `${API}/syllabus/${className}/${subject}`
    );
  };

export const generateLesson =
  (data) => {
    return axios.post(
      `${API}/syllabus/generate-lesson`,
      data
    );
  };