import { useAuth } from "../../context/AuthContext"


export const SenderMessage = ({message}) => {

    const { user } = useAuth();
    return (
        <div key={1} className="px-2 py-1 flex items-center justify-end gap-3 ps-auto">
            <p className="bg-blue-400 text-white rounded p-1"> {message} </p>
            <img className="w-10 h-10 rounded-full shadow-2xl" src={user?.avatars?.image_path} alt="" />
        </div>
    )
}