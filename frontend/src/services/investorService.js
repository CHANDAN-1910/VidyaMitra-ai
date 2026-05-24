import API from "./api";

// GET METRICS
export const getMetrics =
  async () => {

    return await API.get(
      "/investor/metrics"
    );

};

// GET REVENUE
export const getRevenue =
  async () => {

    return await API.get(
      "/investor/revenue"
    );

};

// GET UPDATES
export const getUpdates =
  async () => {

    return await API.get(
      "/investor/updates"
    );

};