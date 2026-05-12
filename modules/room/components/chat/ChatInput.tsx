import { FormEvent, useState } from "react";

import { Send } from "lucide-react";

import { socket } from "@/common/lib/socket";

const ChatInput = () => {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!msg.trim()) return;

    socket.emit("send_msg", msg);

    setMsg("");
  };

  return (
    <form
      className="mt-2 flex w-full items-center gap-2 border-t border-white/10 pt-3 pointer-events-auto"
      onSubmit={handleSubmit}
    >
      <input
        className="input !py-2 !px-3 text-xs"
        placeholder="Send message to room..."
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />
      <button
        className="flex h-9 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white hover:bg-accent/90 transition-all active:scale-95 disabled:opacity-40"
        type="submit"
        disabled={!msg.trim()}
        title="Send Message"
      >
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
};

export default ChatInput;
