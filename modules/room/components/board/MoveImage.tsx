import { useEffect } from "react";

import { motion, useMotionValue } from "framer-motion";
import { Check, X } from "lucide-react";

import { DEFAULT_MOVE } from "@/common/constants/defaultMove";
import { getPos } from "@/common/lib/getPos";
import { socket } from "@/common/lib/socket";

import { useBoardPosition } from "../../hooks/useBoardPosition";
import { useMoveImage } from "../../hooks/useMoveImage";
import { useRefs } from "../../hooks/useRefs";

const MoveImage = () => {
  const { canvasRef } = useRefs();
  const { x, y } = useBoardPosition();
  const { moveImage, setMoveImage } = useMoveImage();

  const imageX = useMotionValue(moveImage.x || 50);
  const imageY = useMotionValue(moveImage.y || 50);

  useEffect(() => {
    if (moveImage.x) imageX.set(moveImage.x);
    else imageX.set(50);
    if (moveImage.y) imageY.set(moveImage.y);
    else imageY.set(50);
  }, [imageX, imageY, moveImage.x, moveImage.y]);

  const handlePlaceImage = () => {
    const [finalX, finalY] = [getPos(imageX.get(), x), getPos(imageY.get(), y)];

    const move: Move = {
      ...DEFAULT_MOVE,
      img: { base64: moveImage.base64 },
      path: [[finalX, finalY]],
      options: {
        ...DEFAULT_MOVE.options,
        selection: null,
        shape: "image",
      },
    };

    socket.emit("draw", move);

    setMoveImage({ base64: "" });
    imageX.set(50);
    imageY.set(50);
  };

  if (!moveImage.base64) return null;

  return (
    <motion.div
      drag
      dragConstraints={canvasRef}
      dragElastic={0}
      dragTransition={{ power: 0.03, timeConstant: 50 }}
      className="absolute top-0 z-50 cursor-grab active:cursor-grabbing"
      style={{ x: imageX, y: imageY }}
    >
      {/* Floating control capsule on top of draggable image */}
      <div className="absolute bottom-full mb-3 flex gap-2 rounded-full border border-white/10 bg-secondary/90 px-2 py-1 backdrop-blur-md shadow-2xl">
        <button
          className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all"
          onClick={handlePlaceImage}
          title="Confirm Placement"
        >
          <Check className="h-4 w-4" />
        </button>
        <button
          className="flex h-7 w-7 items-center justify-center rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
          onClick={() => setMoveImage({ base64: "" })}
          title="Cancel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-neon/50 p-1 bg-white/5 backdrop-blur-xs shadow-2xl">
        <img
          className="pointer-events-none max-w-xs rounded-xl"
          alt="image to place"
          src={moveImage.base64}
        />
      </div>
    </motion.div>
  );
};

export default MoveImage;
