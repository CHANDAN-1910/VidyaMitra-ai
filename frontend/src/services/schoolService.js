import axios from "axios";

const API =
  "https://your-backend-url.com/api";

// CREATE SCHOOL
export const createSchool =
  (data) => {
    return axios.post(
      `${API}/school/create`,
      data
    );
  };

// ADD TEACHER
export const addTeacher =
  (data) => {
    return axios.post(
      `${API}/school/teacher`,
      data
    );
  };

// ADD STUDENT
export const addStudent =
  (data) => {
    return axios.post(
      `${API}/school/student`,
      data
    );
  };

// DASHBOARD
export const getDashboard =
  (id) => {
    return axios.get(
      `${API}/school/dashboard/${id}`
    );
  };