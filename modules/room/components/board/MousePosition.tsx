import { useRef } from "react";

import { motion } from "framer-motion";
import { useInterval, useMouse } from "react-use";

import { getPos } from "@/common/lib/getPos";
import { socket } from "@/common/lib/socket";

import { useBoardPosition } from "../../hooks/useBoardPosition";

const MousePosition = () => {
  const { x, y } = useBoardPosition();

  const prevPosition = useRef({ x: 0, y: 0 });

  const ref = useRef<HTMLDivElement>(null);

  const { docX, docY } = useMouse(ref);

  const touchDevice = window.matchMedia("(pointer: coarse)").matches;

  useInterval(() => {
    if (
      (prevPosition.current.x !== docX || prevPosition.current.y !== docY) &&
      !touchDevice
    ) {
      socket.emit("mouse_move", getPos(docX, x), getPos(docY, y));
      prevPosition.current = { x: docX, y: docY };
    }
  }, 150);

  if (touchDevice) return null;

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none absolute top-0 left-0 z-50 select-none"
      animate={{ x: docX + 16, y: docY + 16 }}
      transition={{ duration: 0.05, ease: "linear" }}
    >
      <div className="rounded-md border border-white/10 bg-secondary/80 px-2 py-0.5 font-mono text-[10px] text-white/50 backdrop-blur-md shadow-lg">
        {getPos(docX, x).toFixed(0)} , {getPos(docY, y).toFixed(0)}
      </div>
    </motion.div>
  );
};

export default MousePosition;
