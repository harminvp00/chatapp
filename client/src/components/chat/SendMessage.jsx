

import { useState } from 'react';
import { io } from 'socket.io-client';
import { useDashboard } from '../../context/DashboardContext';
import { useAuth } from '../../context/AuthContext.jsx';
import { useEffect } from 'react';
const socket = io(import.meta.env.VITE_SERVER_URI);

export const SendMessage = () => {
    const { user } = useAuth();
    const { userInChat } = useDashboard();

    // states
    const [message, setMessage] = useState(""); // used to store the message
    const [socketId, setSocketID] = useState(null);
    const [chats, setChats] = useState([])
    // handle Send Message 
    async function handleSendMessage() {
        socket.emit("client-messages", message);
        console.log('done this task')
    }

    useEffect(() => {
        socket.on("connect", () => {
            console.log("client is connected")
            console.log(socket.id);
        });
    }, []);

    useEffect(() => {
        setInterval(() => {
            socket.on('server-receive', (msg) => {
                if (msg.length === 0) {
                    console.log("No messages yet")
                    return;
                }
                setChats(msg)
            })
        }, 3000);
    })

    function disconnectServer() {
        socket.on('disconnect', () => {
            console.log(socket.id);
            console.log('disconnected')
        });
        console.log('disconnected')

    }

    return (
        <div className='flex bg-[#ffffff85] items-end justify-center p-2 py-3'>
            <button className='mx- text-white font-bold rounded-xl bg-red-400 p-2 hover:cursor-pointer' type='button' onClick={() => disconnectServer()}>
                Disconnect
            </button>
            {/* input box for get and store the message */}
            <textarea
                className='px-4 py-2 border rounded bg-white outline-0 h-10 max-h-50  w-[80%] lg:w-[40%] resize-none'
                type="text"
                placeholder='send a message'
                name='message' value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <div className='flex items-center justify-center pb-1'>

                {/* button for sending a message, trigger an event  */}
                <button
                    disabled={message == "" ? true : false}
                    onClick={() => handleSendMessage()}
                    type='button'
                    className="mx-2 bg-white border-none hover:cursor-pointer hover:opacity-50 transition-opacity ease-in duration-75 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {/* SEND SVG  */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="32px" width="32px" fill="#1f1f1f"><path d="M3,20V4l19,8L3,20Zm2-3l11.85-5L5,7v3.5L11,12L5,13.5V17Zm0,0V12V7v3.5v3V17Z" /></svg>
                </button>
            </div>
        </div>
    )
}