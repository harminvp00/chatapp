

export const ReceiverMessage = ({ image, message }) => {
    return (
        <div key={message} className="px-2 py-1 flex items-center gap-3">
            <img className="w-10 h-10 rounded-full shadow-2xl" src={image} alt="" />
            <p className="bg-red-400 text-white rounded p-1"> {message} </p>
        </div>
    )
}