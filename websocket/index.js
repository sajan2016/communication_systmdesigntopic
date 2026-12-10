const express = require("express");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { Server } = require("socket.io");
const app = express();

const server = createServer(app);

const io = new Server(server);
let nextUserNumber = 1;
// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});
// Socket connection
io.on("connection", (socket) => {
  socket.data.userName = `User ${nextUserNumber++}`;
  console.log(`${socket.data.userName} connected`);
  socket.on("chat-message", (msg) => {
    console.log("Message:", msg);
    io.emit("chat-message", {
      text: msg,
      senderId: socket.id,
      senderName: socket.data.userName,
    });
  });
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});
// Start server
server.listen(5000, () => {
 console.log("Server running on http://localhost:5000");
});