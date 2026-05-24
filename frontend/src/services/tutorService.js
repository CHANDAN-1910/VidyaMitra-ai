import API from "./api";

// ASK AI
export const askTutor =
  async (message) => {

    return await API.post(

      "/ai/tutor",

      { message }

    );

};