import API from "./api";

// GET QUIZ
export const generateQuiz =
  async (topic) => {

    return await API.post(

      "/quiz/generate",

      { topic }

    );

};