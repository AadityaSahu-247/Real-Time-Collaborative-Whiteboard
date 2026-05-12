import { useRef, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { Square, Circle, Minus } from "lucide-react";
import { useClickAway } from "react-use";

import { useOptions } from "@/common/recoil/options";

import { EntryAnimation } from "../../animations/Entry.animations";

const ShapeSelector = () => {
  const [options, setOptions] = useOptions();

  const ref = useRef<HTMLDivElement>(null);

  const [opened, setOpened] = useState(false);

  useClickAway(ref, () => setOpened(false));

  const handleShapeChange = (shape: Shape) => {
    setOptions((prev) => ({
      ...prev,
      shape,
    }));

    setOpened(false);
  };

  return (
    <div className="relative flex items-center group" ref={ref}>
      <button
        className={`btn-icon ${
          opened ? "!bg-white/10 !text-white" : "hover:text-white"
        }`}
        disabled={options.mode === "select"}
        onClick={() => setOpened((prev) => !prev)}
      >
        {options.shape === "circle" && <Circle className="h-4 w-4" />}
        {options.shape === "rect" && <Square className="h-4 w-4" />}
        {options.shape === "line" && <Minus className="h-4 w-4" />}
      </button>

      {/* Tooltip on hover if popover not open */}
      {!opened && (
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Shape: <span className="capitalize text-neon">{options.shape}</span>
        </span>
      )}

      <AnimatePresence>
        {opened && (
          <motion.div
            className="absolute left-12 z-50 flex gap-1 rounded-2xl border border-white/10 bg-secondary/90 p-1.5 backdrop-blur-xl shadow-2xl"
            variants={EntryAnimation}
            initial="from"
            animate="to"
            exit="from"
          >
            <button
              className={`btn-icon !h-8 !w-8 ${
                options.shape === "line" ? "!bg-accent !text-white" : ""
              }`}
              onClick={() => handleShapeChange("line")}
            >
              <Minus className="h-4 w-4" />
            </button>

            <button
              className={`btn-icon !h-8 !w-8 ${
                options.shape === "rect" ? "!bg-accent !text-white" : ""
              }`}
              onClick={() => handleShapeChange("rect")}
            >
              <Square className="h-4 w-4" />
            </button>

            <button
              className={`btn-icon !h-8 !w-8 ${
                options.shape === "circle" ? "!bg-accent !text-white" : ""
              }`}
              onClick={() => handleShapeChange("circle")}
            >
              <Circle className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShapeSelector;
