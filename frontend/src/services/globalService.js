import API from "./api";

// GET COUNTRIES
export const getCountries =
  async () => {

    return await API.get(
      "/global/countries"
    );

};

// GET CURRICULUMS
export const getCurriculums =
  async () => {

    return await API.get(
      "/global/curriculums"
    );

};

// GET ANALYTICS
export const getAnalytics =
  async () => {

    return await API.get(
      "/global/analytics"
    );

};