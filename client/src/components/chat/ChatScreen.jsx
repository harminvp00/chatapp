
import { ChatScreenHeader } from "./ChatScreenHeader.jsx";
import chat_bg_image from '../../assets/chatscreen-bg.png'
import { useDashboard } from "../../context/DashboardContext.jsx";
import { SendMessage } from "./SendMessage.jsx";
import { SenderMessage } from "../message/SenderMessage.jsx";
import { ReceiverMessage } from "../message/ReceiverMessage.jsx";

export const ChatScreen = () => {

    const { chatOpen, userInChat } = useDashboard();

    return (
        <div className="flex-1 border-l">
            {
                !chatOpen ?
                    <div className="h-screen bg-[#F7F5F3] opacity-90 flex flex-col items-center justify-center">
                        <img className="w-50 h-50 " src="chat.png" />
                        <h1 className="text-2xl font-bold"> QuickChat </h1>
                        <p> Connect with your friend and start communicate from today.</p>
                    </div>
                    :
                    <div className="relative">
                        <ChatScreenHeader />

                        <div className="w-full absolute z-100 grid">
                            <SenderMessage message="Hello, harmin" />
                            <ReceiverMessage image={userInChat?.image} message="Hey harmin" />
                            <SenderMessage message="How was you day?" />
                            <ReceiverMessage image={userInChat?.image} message="I am fine and happy" />
                            <SenderMessage message="what do you used do nowdays?" />

                            <ReceiverMessage image={userInChat?.image} message="after long time talking to you?" />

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