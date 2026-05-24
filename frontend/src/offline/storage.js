const STORAGE_KEY = "vidyamitra_offline_data";

// SAVE DATA LOCALLY
export const saveOfflineData = (key, data) => {

  let existing =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

  existing[key] = data;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(existing)
  );
};

// GET DATA
export const getOfflineData = (key) => {

  let data =
    JSON.parse(localStorage.getItem(STORAGE_KEY));

  return data ? data[key] : null;
};