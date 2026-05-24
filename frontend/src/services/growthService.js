import axios from "axios";

const API =
  "https://your-backend-url.com/api";

// WAITLIST
export const joinWaitlist =
  (data) => {
    return axios.post(
      `${API}/growth/waitlist`,
      data
    );
  };

// FEEDBACK
export const submitFeedback =
  (data) => {
    return axios.post(
      `${API}/growth/feedback`,
      data
    );
  };