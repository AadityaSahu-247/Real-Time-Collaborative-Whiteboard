import { useEffect, useState } from "react";

import { motion } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  Share2,
  Download,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/router";

import { CANVAS_SIZE } from "@/common/constants/canvasSize";
import { DEFAULT_EASE } from "@/common/constants/easings";
import { useViewportSize } from "@/common/hooks/useViewportSize";
import { useModal } from "@/common/recoil/modal";

import { useRefs } from "../../hooks/useRefs";
import ShareModal from "../../modals/ShareModal";
import BackgroundPicker from "./BackgoundPicker";
import ColorPicker from "./ColorPicker";
import HistoryBtns from "./HistoryBtns";
import ImagePicker from "./ImagePicker";
import LineWidthPicker from "./LineWidthPicker";
import ModePicker from "./ModePicker";
import ShapeSelector from "./ShapeSelector";

const ToolBar = () => {
  const { canvasRef, bgRef } = useRefs();
  const { openModal } = useModal();
  const { width } = useViewportSize();

  const [opened, setOpened] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (width >= 1024) setOpened(true);
    else setOpened(false);
  }, [width]);

  const handleExit = () => router.push("/");

  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = CANVAS_SIZE.width;
    canvas.height = CANVAS_SIZE.height;

    const tempCtx = canvas.getContext("2d");

    if (tempCtx && canvasRef.current && bgRef.current) {
      tempCtx.drawImage(bgRef.current, 0, 0);
      tempCtx.drawImage(canvasRef.current, 0, 0);
    }

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "novaboard-export.png";
    link.click();
  };

  const handleShare = () => openModal(<ShareModal />);

  return (
    <>
      {/* Toggle Button for mobile/tablet screens */}
      <motion.button
        className="absolute top-1/2 left-0 z-50 flex h-12 w-8 -translate-y-1/2 items-center justify-center rounded-r-2xl border-y border-r border-white/10 bg-secondary/90 text-white backdrop-blur-md lg:hidden shadow-2xl pointer-events-auto"
        onClick={() => setOpened(!opened)}
      >
        {opened ? (
          <ChevronLeft className="h-5 w-5" />
        ) : (
          <ChevronRight className="h-5 w-5" />
        )}
      </motion.button>

      {/* Main Floating ToolBar Panel */}
      <motion.div
        className="absolute left-6 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-4 rounded-3xl border border-white/10 bg-secondary/80 p-4 backdrop-blur-xl shadow-2xl pointer-events-auto"
        animate={{
          x: opened ? 0 : -160,
          opacity: opened ? 1 : 0.2,
        }}
        transition={{
          duration: 0.3,
          ease: DEFAULT_EASE,
        }}
      >
        {/* Undo/Redo section */}
        <div className="flex flex-col items-center gap-2">
          <HistoryBtns />
        </div>

        <div className="h-px w-full bg-white/10" />

        {/* Primary Draw Tools group */}
        <div className="flex flex-col items-center gap-3">
          <ModePicker />
          <ShapeSelector />
          <ColorPicker />
          <LineWidthPicker />
          <ImagePicker />
        </div>

        <div className="h-px w-full bg-white/10" />

        {/* Canvas & Exits group */}
        <div className="flex flex-col items-center gap-3">
          <BackgroundPicker />

          {/* Share tool */}
          <div className="group relative">
            <button className="btn-icon" onClick={handleShare}>
              <Share2 className="h-5 w-5 text-white/80 group-hover:text-neon" />
            </button>
            <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap">
              Share Workspace
            </span>
          </div>

          {/* Download canvas */}
          <div className="group relative">
            <button className="btn-icon" onClick={handleDownload}>
              <Download className="h-5 w-5 text-white/80 group-hover:text-neon" />
            </button>
            <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap">
              Export PNG
            </span>
          </div>

          {/* Exit Workspace */}
          <div className="group relative">
            <button
              className="btn-icon hover:!bg-red-500/20"
              onClick={handleExit}
            >
              <LogOut className="h-5 w-5 text-red-400" />
            </button>
            <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-red-400 shadow-xl border border-white/10 group-hover:block whitespace-nowrap">
              Leave Room
            </span>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ToolBar;
