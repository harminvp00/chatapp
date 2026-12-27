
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
    const { userOnline, joinRoom, roomID, setRoomID } = useSocket();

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

    // function connectToSocket() {
    //     socket.on('conenction', () => {
    //         setSocketID(socket.id);
    //     });
    // }

    // handle open chat  
    const handleOpenChat = (id, uname, image, conversation_id) => {

        // if user click on same friend then rest code will not execute 
        if(userInChat?.id === id) return;

        setUserInChat(null); // init receiver info null / clear previous receiver info 
        setChatOpen(true); // open side panel for chatting

        setUserInChat({ id, uname, image, conversation_id }); // setup receiver information 
        setRoomID(`room:${conversation_id}`); // init room id 

        // socket calls 
        userOnline()
        joinRoom(`room:${conversation_id}`)
        
    }   

    function handleChatClose() {
        // this method is close the chat panel in dashboard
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
                userListAfterSearch, enableUserListView, handleFetchUserList,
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