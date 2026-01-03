import { io } from "socket.io-client";
import { url } from "../Theme";

const socket = io(url.SocketURL, {
  // const socket = io("https://49bd-2409-40d6-d5-552d-b5d3-f3c-512c-bdfb.ngrok-free.app", {
  transports: ["websocket"],
  forceNew: false,
  autoConnect: false,
  reconnection: true,
  reconnectionDelay: 3000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: Infinity
});
export default socket 