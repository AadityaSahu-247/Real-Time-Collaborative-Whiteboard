import { useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { Palette } from "lucide-react";
import { RgbaColorPicker } from "react-colorful";
import { useClickAway } from "react-use";

import { useOptions } from "@/common/recoil/options/options.hooks";

import { EntryAnimation } from "../../animations/Entry.animations";

const ColorPicker = () => {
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
        <Palette className="h-4 w-4" />
      </button>

      {/* Hover tooltip */}
      {!opened && (
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Color Palette
        </span>
      )}

      <AnimatePresence>
        {opened && (
          <motion.div
            className="absolute left-12 top-0 z-50 flex w-64 flex-col gap-4 rounded-3xl border border-white/10 bg-secondary/95 p-4 backdrop-blur-2xl shadow-2xl"
            variants={EntryAnimation}
            initial="from"
            animate="to"
            exit="from"
          >
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-bold text-white/90 uppercase tracking-wider font-inter">
                  Stroke / Line
                </h2>
                <div
                  className="h-3 w-3 rounded-full border border-white/20"
                  style={{
                    backgroundColor: `rgba(${options.lineColor.r},${options.lineColor.g},${options.lineColor.b},${options.lineColor.a})`,
                  }}
                />
              </div>
              <RgbaColorPicker
                color={options.lineColor}
                onChange={(e) => {
                  setOptions({
                    ...options,
                    lineColor: e,
                  });
                }}
                className="!w-full !rounded-xl overflow-hidden custom-layout"
              />
            </div>

            <div className="h-px w-full bg-white/10" />

            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-bold text-white/90 uppercase tracking-wider font-inter">
                  Fill / Background
                </h2>
                <div
                  className="h-3 w-3 rounded-full border border-white/20"
                  style={{
                    backgroundColor: `rgba(${options.fillColor.r},${options.fillColor.g},${options.fillColor.b},${options.fillColor.a})`,
                  }}
                />
              </div>
              <RgbaColorPicker
                color={options.fillColor}
                onChange={(e) => {
                  setOptions({
                    ...options,
                    fillColor: e,
                  });
                }}
                className="!w-full !rounded-xl overflow-hidden custom-layout"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ColorPicker;
