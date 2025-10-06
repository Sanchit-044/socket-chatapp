import { Server, Socket } from "socket.io";
import Message from "../models/message";

export function initSocket(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.data.username = socket.id;

    socket.on("join", (username: string) => {
      socket.data.username = username || socket.id;
      console.log(`${socket.id} set username to ${socket.data.username}`);
      io.emit("user:joined", { username: socket.data.username });
    });

    socket.on("chat:message", async (msg: string) => {
      const sender = socket.data.username || socket.id;
      console.log(`${sender}: ${msg}`);

      const message = new Message({ text: msg, sender });
      await message.save();

      io.emit("chat:message", { sender, text: msg });
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.data.username}`);
      io.emit("user:left", { username: socket.data.username });
    });
  });
}
