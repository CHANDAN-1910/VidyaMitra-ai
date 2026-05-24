import API from "./api";

// LOGIN
export const loginUser =
  async (data) => {

    return await API.post(
      "/auth/login",
      data
    );

};

// REGISTER
export const registerUser =
  async (data) => {

    return await API.post(
      "/auth/register",
      data
    );

};