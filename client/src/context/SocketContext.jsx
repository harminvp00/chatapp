

import { useAuth } from "./AuthContext";
import { createContext, useContext, useState, useEffect } from "react";
import { io, Manager } from 'socket.io-client';
import { contextNotFound } from "../Errors/context.error";

// creating a socket context 
const socketContext = createContext();
const socket = io(import.meta.env.VITE_SERVER_URI, {
    reconnectionDelayMax: 10000
});

// socket provider 
export default function SocketProvider({ children }) {
    
    const { user } = useAuth();
  
    const [socketId, setSocketId] = useState(null);
    const [receiverId, setReceiverId] = useState(null);
    const [roomID, setRoomID] = useState();
    const [chats, setChats] = useState([]);

    // I need a message model to send it to the receiver 
    const [message, setMessage] = useState();

    useEffect(() => {
        socket.on("connect", () => {
            console.log("User connected To (Clinet)", socket.id);
        });
    }, []);

   
    function receiveMessage() {
        socket.on("receive", (message) => {
            console.log(message);
            chats.push(message);        
        });
    }

    function joinRoom(room) {
        socket.emit('join-room', room, (response) => {
            console.log(response)
        });
    }

    function sendMessageTo(receiver, message) {

        const messageModel = {
            private: true,
            sender: user?.id,
            receiver,
            content: message,
            room: roomID
        }

        socket.emit("send", messageModel);
        chats.push(messageModel);
        setMessage("");
        receiveMessage()
    }
    
    function userOnline() {
        const online = { 
            user_id: user?.id,
            socket_id: socket.id
        }
        socket.emit('online', online)
    }

    async function handleSendMessage() {
        alert("will make this later");
        setMessage("")
    }
   
    function disconnectServer() {
        socket.on('disconnect', () => {
        });
    }

    return <socketContext.Provider
        value={{
            socketId, setSocketId, receiverId, setReceiverId,
            message, setMessage, sendMessageTo, roomID, setRoomID,
            handleSendMessage, disconnectServer, userOnline, joinRoom, chats
        }}>
        {children}
    </socketContext.Provider>
}


export const useSocket = () => {
    const socketcontext = useContext(socketContext);
    if (!socketcontext) {
        throw new contextNotFound();
    }
    return socketcontext;
}