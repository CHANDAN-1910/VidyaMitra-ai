import { io } from "socket.io-client";

const socket = io(
  "https://vidyamitra-backend-tj78.onrender.com"
);

export default socket;