import API from "./api";

// GET ORGANIZATIONS
export const getOrganizations =
  async () => {

    return await API.get(
      "/enterprise/organizations"
    );

};

// GET SUBSCRIPTIONS
export const getSubscriptions =
  async () => {

    return await API.get(
      "/enterprise/subscriptions"
    );

};