import { useEffect, useState } from "react";

import { motion } from "framer-motion";
import { Navigation } from "lucide-react";

import { socket } from "@/common/lib/socket";
import { useRoom } from "@/common/recoil/room";

import { useBoardPosition } from "../../hooks/useBoardPosition";

const UserMouse = ({ userId }: { userId: string }) => {
  const { users } = useRoom();
  const boardPos = useBoardPosition();

  const [msg, setMsg] = useState("");
  const [x, setX] = useState(boardPos.x.get());
  const [y, setY] = useState(boardPos.y.get());
  const [pos, setPos] = useState({ x: -1, y: -1 });

  useEffect(() => {
    socket.on("mouse_moved", (newX, newY, socketIdMoved) => {
      if (socketIdMoved === userId) {
        setPos({ x: newX, y: newY });
      }
    });

    const handleNewMsg = (msgUserId: string, newMsg: string) => {
      if (msgUserId === userId) {
        setMsg(newMsg);

        setTimeout(() => {
          setMsg("");
        }, 3000);
      }
    };
    socket.on("new_msg", handleNewMsg);

    return () => {
      socket.off("mouse_moved");
      socket.off("new_msg", handleNewMsg);
    };
  }, [userId]);

  useEffect(() => {
    const unsubscribe = boardPos.x.onChange(setX);
    return unsubscribe;
  }, [boardPos.x]);

  useEffect(() => {
    const unsubscribe = boardPos.y.onChange(setY);
    return unsubscribe;
  }, [boardPos.y]);

  const user = users.get(userId);
  const color = user?.color || "#38bdf8";

  return (
    <motion.div
      className={`pointer-events-none absolute top-0 left-0 z-40 flex flex-col items-start ${
        pos.x === -1 && "hidden"
      }`}
      animate={{ x: pos.x + x, y: pos.y + y }}
      transition={{ duration: 0.1, ease: "linear" }}
    >
      {/* Custom Vector Pointer */}
      <Navigation
        className="h-5 w-5 -rotate-90 origin-top-left drop-shadow"
        style={{ color, fill: color }}
      />

      {/* User Display Label */}
      <div
        className="ml-3 mt-1 rounded-r-xl rounded-bl-xl px-2 py-0.5 text-[10px] font-bold text-white shadow-md font-inter tracking-wide whitespace-nowrap"
        style={{ backgroundColor: color }}
      >
        {user?.name || "Anonymous"}
      </div>

      {/* Realtime chat message balloon */}
      {msg && (
        <motion.div
          initial={{ opacity: 0, y: 5, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute top-full left-4 mt-2 max-w-[16rem] rounded-2xl border border-white/20 bg-secondary/95 p-2.5 px-3.5 text-xs text-white shadow-2xl backdrop-blur-xl break-words"
        >
          {msg}
        </motion.div>
      )}
    </motion.div>
  );
};

export default UserMouse;
