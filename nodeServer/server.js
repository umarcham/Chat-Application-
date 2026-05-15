const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const path = require("path");

app.use(express.static(path.join(__dirname, "..")));
// store users
const users = {};



io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // user joins
    socket.on("join", (name) => {
        users[socket.id] = name;

        socket.broadcast.emit("user-joined", name);
    });

    // message send
    socket.on("send", (message) => {
        socket.broadcast.emit("receive", {
            message: message,
            name: users[socket.id]
        });
    });

    // disconnect
    socket.on("disconnect", () => {
        if (users[socket.id]) {
            socket.broadcast.emit("user-left", users[socket.id]);
            delete users[socket.id];
        }
    });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});