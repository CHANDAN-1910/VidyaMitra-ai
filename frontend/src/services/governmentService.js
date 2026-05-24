import axios from "axios";

const API =
  "https://your-backend-url.com/api";

// CREATE DISTRICT
export const createDistrict =
  (data) => {
    return axios.post(
      `${API}/government/district`,
      data
    );
  };

// APPROVE SCHOOL
export const approveSchool =
  (data) => {
    return axios.post(
      `${API}/government/approve-school`,
      data
    );
  };

// GENERATE REPORT
export const generateReport =
  (data) => {
    return axios.post(
      `${API}/government/report`,
      data
    );
  };