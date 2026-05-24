import axios from "axios";
import { getData } from "../storage/localStorage";

const API =
  "https://vidyamitra-backend-tj78.onrender.com/api";

export const syncData = async () => {

  const offline =
    await getData("chapters");

  await axios.post(
    `${API}/sync/offline`,
    {
      data: offline
    }
  );

};