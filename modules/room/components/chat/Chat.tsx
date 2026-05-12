import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";
import { MessageSquare, ChevronDown } from "lucide-react";
import { useList } from "react-use";

import { DEFAULT_EASE } from "@/common/constants/easings";
import { socket } from "@/common/lib/socket";
import { useRoom } from "@/common/recoil/room";

import ChatInput from "./ChatInput";
import Message from "./Message";

const Chat = () => {
  const room = useRoom();

  const msgList = useRef<HTMLDivElement>(null);

  const [newMsg, setNewMsg] = useState(false);
  const [opened, setOpened] = useState(false);
  const [msgs, handleMsgs] = useList<Message>([]);

  useEffect(() => {
    const handleNewMsg = (userId: string, msg: string) => {
      const user = room.users.get(userId);

      handleMsgs.push({
        userId,
        msg,
        id: msgs.length + 1,
        username: user?.name || "Anonymous",
        color: user?.color || "#38bdf8",
      });

      setTimeout(() => {
        msgList.current?.scroll({ top: msgList.current?.scrollHeight });
      }, 50);

      if (!opened) setNewMsg(true);
    };

    socket.on("new_msg", handleNewMsg);

    return () => {
      socket.off("new_msg", handleNewMsg);
    };
  }, [handleMsgs, msgs.length, opened, room.users]);

  return (
    <motion.div
      className="absolute bottom-0 right-4 z-50 flex h-[340px] w-80 flex-col overflow-hidden rounded-t-2xl border-x border-t border-white/10 bg-secondary/80 backdrop-blur-2xl shadow-2xl sm:right-6 sm:w-96 pointer-events-auto"
      animate={{ y: opened ? 0 : 292 }}
      transition={{ ease: DEFAULT_EASE, duration: 0.3 }}
    >
      {/* Header Bar */}
      <button
        className="flex w-full select-none items-center justify-between border-b border-white/10 bg-secondary/90 px-5 py-3.5 text-white hover:bg-secondary transition-colors"
        onClick={() => {
          setOpened((prev) => !prev);
          setNewMsg(false);
        }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/20 text-accent">
            <MessageSquare className="h-3.5 w-3.5" />
          </div>
          <span className="font-poppins text-xs font-bold tracking-wide">
            Room Chat
          </span>

          {newMsg && !opened && (
            <span className="rounded-full bg-neon px-2 py-0.5 text-[9px] font-extrabold text-secondary animate-pulse uppercase tracking-wider">
              New
            </span>
          )}
        </div>

        <motion.div
          animate={{ rotate: opened ? 0 : 180 }}
          transition={{ ease: DEFAULT_EASE, duration: 0.3 }}
          className="text-white/60 hover:text-white"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </button>

      {/* Messages & Input section */}
      <div className="flex flex-1 flex-col justify-between p-3.5 overflow-hidden">
        <div
          className="flex-1 overflow-y-auto pr-1 overflow-overlay custom-layout"
          ref={msgList}
        >
          {msgs.length === 0 ? (
            <div className="flex h-full items-center justify-center text-center">
              <p className="text-xs text-white/30 font-inter">
                No messages yet. Start the conversation below!
              </p>
            </div>
          ) : (
            msgs.map((msg) => <Message key={msg.id} {...msg} />)
          )}
        </div>
        <ChatInput />
      </div>
    </motion.div>
  );
};

export default Chat;
