
import { createContext, useContext } from "react";
import { contextNotFound } from "../Errors/context.error.js";
import { useState, useMemo } from "react";
import { io } from 'socket.io-client';
import api from "../api/api.js";
import { useAuth } from "./AuthContext.jsx";
import { useSocket } from "./SocketContext.jsx";


const DashboardContext = createContext();

export default function DashboardProvider({ children }) {
    const socket = useMemo(() => io("http://localhost:3000"), [])

    const { user } = useAuth();
    const { userOnline, joinRoom } = useSocket();

    // states
    const [socketID, setSocketID] = useState(null);
    const [chatOpen, setChatOpen] = useState(false);
    const [userInChat, setUserInChat] = useState(null);
    const [swUsername, setSWUsername] = useState("")
    const [userListAfterSearch, setUserListAfterSearch] = useState([]);
    const [enableUserListView, setEnableUserListView] = useState(false);

    async function handleFetchUserList() {
        const response = await api.get(`/chat/user/search/${swUsername}`);
        setEnableUserListView(true);
        setUserListAfterSearch(response?.data?.results);
    }

    async function createConversation(member1, member2) {
        const response = await api.post(`/chat/user/conversation/create`, {
            member1, member2, conversations_ids: user?.conversation_members.map(ele => ele.conversation_id)
        });
    }

    function connectToSocket() {
        socket.on('conenction', () => {
            setSocketID(socket.id);
        });

        socket.emit("welcome", "hello from harmin")
    }

    // handle open chat  
    const handleOpenChat = (id, uname, image, conversation_id) => {

        // state call and changes 
        setUserInChat(null);
        setChatOpen(true)
        setUserInChat({
            id, uname, image, conversation_id
        });

        console.log(conversation_id)
        // socket calls 
        userOnline()
        joinRoom(`room:${conversation_id}`)
        
    }   

    function handleChatClose() {
        // this method is close the open chat in dashboard 
        setChatOpen(false);
        setUserInChat(null);
    }

    function resetStates() {
        setSWUsername("");
        setUserListAfterSearch([]);
        setEnableUserListView(false);
    }

    return (
        <DashboardContext.Provider
            value={{
                socketID, setSocketID, chatOpen, setChatOpen,
                userInChat, setUserInChat, swUsername, setSWUsername,
                userListAfterSearch, enableUserListView, handleFetchUserList, connectToSocket,
                createConversation, handleOpenChat, handleChatClose, resetStates,
            }}>

            {children}

        </DashboardContext.Provider>
    )
}

export const useDashboard = () => {
    const dashboard_context = useContext(DashboardContext);

    if (!dashboard_context) {
        throw new contextNotFound();
    }

    return dashboard_context;
}