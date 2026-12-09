import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import { createServer } from "node:http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

const io = new Server(server, {
    cors:{
        origin: process.env.CLIENT_URL,
        credentials: true
    }
});

io.use(socketAuth);

//when frontend connects
io.on("connection", (socket) => {
    console.log("user connected:", socket.id);

    //when frontend disconnects
    socket.on("disconnected", () => {
        console.log("user disconnected:", socket.id);
    });
});

//Start backend
async function startServer() {
    await connectDB();

    server.listen(PORT,"0.0.0.0",() => {
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();