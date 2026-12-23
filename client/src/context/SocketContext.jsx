

import { useAuth } from "./AuthContext";
import { createContext, useContext, useState, useEffect } from "react";
import { io, Manager } from 'socket.io-client';
import { contextNotFound } from "../Errors/context.error";

// creating a socket context 
const socketContext = createContext();
const socket = io(import.meta.env.VITE_SERVER_URI, {
    reconnectionDelayMax: 10000
});
const manager = new Manager(import.meta.env.VITE_SERVER_URI);

// socket provider 
export default function SocketProvider({ children }) {
    
    const { user } = useAuth();
  
    const [socketId, setSocketId] = useState(null);
    const [receiverId, setReceiverId] = useState(null);
    
    const [message, setMessage] = useState("");
    const [chats, setChats] = useState();

    useEffect(() => {
        socket.on("connect", () => {
            console.log("User connected To (clinet)", socket.id);
        });
    }, []);

    useEffect(() => {
        socket.on('hello', (msg) => {
            console.log(msg)
        })
    })

        
    // receiver 
    socket.on("receive", (messages) => {    
        setChats(messages);
    })

    function joinRoom(room) {
        socket.emit('join-room', room, (response) => {
            console.log(response)
        });
    }

    function sendMessageTo(receiver, message){
        socket.emit("send", {
            sender: user?.id,
            receiver,
            content: message,
        });
        setMessage("")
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
            message, setMessage, chats, setChats, sendMessageTo,
            handleSendMessage, disconnectServer, userOnline, joinRoom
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