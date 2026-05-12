import { useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { Sliders } from "lucide-react";
import { useClickAway } from "react-use";

import { useOptions } from "@/common/recoil/options";

import { EntryAnimation } from "../../animations/Entry.animations";

const LineWidthPicker = () => {
  const [options, setOptions] = useOptions();

  const ref = useRef<HTMLDivElement>(null);

  const [opened, setOpened] = useState(false);

  useClickAway(ref, () => setOpened(false));

  return (
    <div className="relative flex items-center group" ref={ref}>
      <button
        className={`btn-icon ${
          opened ? "!bg-white/10 !text-white" : "hover:text-white"
        }`}
        onClick={() => setOpened(!opened)}
        disabled={options.mode === "select"}
      >
        <Sliders className="h-4 w-4" />
      </button>

      {/* Hover tooltip */}
      {!opened && (
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Stroke Width: <span className="text-neon">{options.lineWidth}px</span>
        </span>
      )}

      <AnimatePresence>
        {opened && (
          <motion.div
            className="absolute left-12 top-0 z-50 flex w-48 flex-col gap-2 rounded-2xl border border-white/10 bg-secondary/95 p-3 backdrop-blur-xl shadow-2xl"
            variants={EntryAnimation}
            initial="from"
            animate="to"
            exit="from"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 font-inter">
                Width
              </span>
              <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-xs font-bold text-neon border border-white/5">
                {options.lineWidth}px
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={options.lineWidth}
              onChange={(e) =>
                setOptions((prev) => ({
                  ...prev,
                  lineWidth: parseInt(e.target.value, 10),
                }))
              }
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-accent"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LineWidthPicker;
