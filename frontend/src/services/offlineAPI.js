import axios from "axios";

const API =
  "https://your-backend-url.com/api";

// SMART API CALL (ONLINE + OFFLINE FALLBACK)
export const safeAPI = async (url, fallbackKey) => {

  try {

    const res =
      await axios.get(`${API}${url}`);

    return res.data;

  } catch (err) {

    console.log("OFFLINE MODE ACTIVE");

    const offline =
      JSON.parse(
        localStorage.getItem(
          "vidyamitra_offline_data"
        )
      );

    return offline?.[fallbackKey] || [];
  }

};