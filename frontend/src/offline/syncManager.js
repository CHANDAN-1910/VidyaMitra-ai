import axios from "axios";
import { getOfflineData } from "./storage";

const API =
  "https://your-backend-url.com/api";

// SYNC OFFLINE DATA TO SERVER
export const syncOfflineData = async () => {

  const offline =
    JSON.parse(
      localStorage.getItem(
        "vidyamitra_offline_data"
      )
    );

  if (!offline) return;

  try {

    await axios.post(
      `${API}/sync/offline`,
      offline
    );

    console.log("SYNC COMPLETE");

  } catch (err) {
    console.log("SYNC FAILED");
  }

};