const http = require("http");
const express = require("express");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const port = 8000;

io.on("connection", (socket) => {
  socket.on("join-room", ({ room }) => {
    socket.join(room);
    console.log(`Socket ${socket.id} joined room: ${room}`);
  });

  socket.on("offer", ({ sdp }) => {
    const room = Array.from(socket.rooms)[1];
    socket.to(room).emit("offer", {
      sdp
    })
  })  

  socket.on("answer", ({ sdp }) => {
    const room = Array.from(socket.rooms)[1];
    socket.to(room).emit("answer", {
      sdp
    })
  })

  socket.on("ice-candidate", ({ candidate }) => {
    const room = Array.from(socket.rooms)[1];
    socket.to(room).emit("ice-candidate", {
      candidate
    })
  })
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
