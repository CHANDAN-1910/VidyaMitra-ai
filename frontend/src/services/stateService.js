import API from "./api";

// GET STATES
export const getStates =
  async () => {

    return await API.get(
      "/states/states"
    );

};

// CREATE STATE
export const createState =
  async (data) => {

    return await API.post(

      "/states/create-state",

      data

    );

};