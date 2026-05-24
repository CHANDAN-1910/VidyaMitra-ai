import axios from "axios";

const API =
  "https://your-backend-url.com/api";

// GET COURSES
export const getCourses =
  () => {
    return axios.get(
      `${API}/teacher-training/courses`
    );
  };

// GENERATE LESSON PLAN
export const generateLessonPlan =
  (data) => {
    return axios.post(
      `${API}/teacher-training/lesson-plan`,
      data
    );
  };