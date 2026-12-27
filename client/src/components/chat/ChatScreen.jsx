
import { ChatScreenHeader } from "./ChatScreenHeader.jsx";
import chat_bg_image from '../../assets/chatscreen-bg.png'
import { useDashboard } from "../../context/DashboardContext.jsx";
import { SendMessage } from "./SendMessage.jsx";
import { SenderMessage } from "../message/SenderMessage.jsx";
import { ReceiverMessage } from "../message/ReceiverMessage.jsx";
import { useSocket } from "../../context/SocketContext.jsx";

export const ChatScreen = () => {

    const { chatOpen } = useDashboard();
    const { chats } = useSocket();

    return (
        <div className="flex-1">
            {
                !chatOpen ?
                    <div className="h-screen bg-[#F7F5F3] opacity-90 flex flex-col items-center justify-center text-center">
                        <img className="w-50 h-50 " src="chat.png" />
                        <h1 className="text-2xl font-bold"> QuickChat </h1>
                        <p className="mx-10"> Connect with your friend and start communicate from today.</p>
                    </div>
                    :
                    <div className="relative">

                        {/* contains user profile picture, and username etc */}
                        <ChatScreenHeader />

                        <div className="w-full absolute z-100 grid">
                            {/* {
                                chats.length === 0 ?
                                    "No message are available" :
                                    chats.map((ele) => {
                                        console.log(ele)
                                    })
                            } */}
                        </div>
                        
                        <div
                            style={{ backgroundImage: `url(${chat_bg_image})`, height: `calc(100vh - 56px)` }}
                            className='absolute top-13 flex flex-col w-full bg-center bg-no-repeat bg-cover '>
                            <div className="flex-1"></div>
                            <SendMessage/>
                        </div>
                    </div>
            }
        </div>
    )
} 