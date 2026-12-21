
// plugins
import express from "express";
import { Server } from 'socket.io';
import http from "http";

import cors from "cors";
import cookieParser from "cookie-parser";

// configurations
import startApp from "./src/app.js";
import prisma from "./src/config/prisma.js";

// server routes
import routes from "./src/routes/index.js";
import { _env } from "./src/config/env.js";
import { limiter } from "./src/middlewares/RateLimit.js";
import { map } from "zod";

// instances for server/websockets
const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173"
    ],
    methods: ['GET', 'POST', 'PUT'],
    credentials: true,
  })
);
// other middlewares 
app.use(cookieParser());
app.use(express.json());
app.use(limiter);

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://10.152.124.61:5173"
    ],
    methods: ['GET', 'POST', "PUT"],
    credentials: true,
  },

  // handle disconnection by pretending that there was no disconnection, this feature is called 'connection state recovery', it temporarily store all connection state and try to recovers it when it is reconnects, 
  connectionStateRecovery: {}
});


const userMap = {};
const messages = [];

io.on("connection", (socket) => {
  console.log("User Connecteed To (Server)");
  
  socket.on('join-room', (room, callback) => {
    socket.join(room);
    callback({
      status: 'OK',
      message: `Joined ${room} successfully`
    });
    console.log(socket.rooms);
  })
  console.log(socket.rooms) 

  // on online
  socket.on('online', ({ user_id, socket_id }) => {
    userMap[user_id] = socket_id;
  });

  socket.on('send', (message)=>{
    messages.push(message);
    socket.to(userMap[message.receiver]).emit("receive", messages);
  });


  // on disconnect 
  socket.on("disconnect", () => {
    console.log('disconnects');
  });
});

app.set('io', io)

// application server
startApp(server);



// status routes
app.get("/", (req, res) => {
  const rawUA = req.get("user-agent");
  res.send(rawUA);
});

// applications routes
app.use(routes);

app.use((req, res) => {
  res.status(404).sendFile('/home/harmin/Desktop/web3_projects/QuickChat/server/public/NotFound.html');
});

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: `${err.name} -> ${err.message}`,
  });
});

const shutdown = async () => {
  console.log("Shutting down server...");

  await prisma.$disconnect();

  io.close();
  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
