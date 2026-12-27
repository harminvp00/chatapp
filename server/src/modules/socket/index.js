
import { Server } from "socket.io";
import prisma from "../../config/prisma.js";

export let io;
const userMap = {};
const messages = [];
let clients = 0;

export default async function initSocket(server) {

    io = new Server(server, {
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


    io.on('connection', (socket) => {
        console.log("User Connecteed To (Server)");

        socket.on('join-room', (room, callback) => {
            socket.join(room);
            console.log(socket.rooms)
            callback({
                status: 'OK',
                message: `Joined ${room} successfully`
            });
        });



        // on online
        socket.on('online', ({ user_id, socket_id }) => {
            if (Object.hasOwn(userMap, user_id)) {
                if (userMap[user_id] === socket_id) {
                    return;
                } else {
                    userMap[user_id] = socket_id;
                    clients++;
                }
            }
        });

        socket.on('send', async (message) => {
            messages.push(message);

            if (message?.room || message?.private) {
                // const response = await prisma.$transaction(async (tx) => {
                //     const conversation_id = room.slice(5);
                //     return await tx.messages.create({
                //         data: {
                //             ciphertext: message?.content,
                //             sender_id: message?.sender,
                //             conversation_id,
                //         }
                //     })
                // })
                socket.to(message?.room).emit("receive", message);
            }
        });


        // on disconnect 
        socket.on("disconnect", () => {
            console.log('disconnects');
        });
    })
}


