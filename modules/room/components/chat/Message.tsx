import { socket } from "@/common/lib/socket";

const Message = ({ userId, msg, username, color }: Message) => {
  const me = socket.id === userId;

  return (
    <div className={`my-2 flex w-full ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex flex-col gap-1 max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs shadow-md ${
          me
            ? "bg-accent/30 border border-accent/40 text-white rounded-br-xs ml-auto backdrop-blur-md"
            : "bg-secondary/90 border border-white/10 text-white rounded-bl-xs mr-auto backdrop-blur-md"
        }`}
      >
        {!me && (
          <span style={{ color }} className="font-bold text-[10px] font-inter tracking-wide">
            {username}
          </span>
        )}
        <p className="font-inter leading-relaxed break-words select-text">
          {msg}
        </p>
      </div>
    </div>
  );
};

export default Message;
