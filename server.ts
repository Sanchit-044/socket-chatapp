import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import app from "./src/app";
import { initSocket } from "./src/socket";
import connectDB from "./src/config/db";

dotenv.config();
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});
initSocket(io);

connectDB();

server.listen(PORT, () => {
  console.log(`Server live on ${PORT}`);
});
