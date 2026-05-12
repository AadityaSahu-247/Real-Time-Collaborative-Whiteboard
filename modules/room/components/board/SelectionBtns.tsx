import { Trash2, Move, Copy } from "lucide-react";

import { useOptionsValue } from "@/common/recoil/options";

import { useRefs } from "../../hooks/useRefs";

const SelectionBtns = () => {
  const { selection } = useOptionsValue();
  const { selectionRefs } = useRefs();

  let top;
  let left;

  if (selection) {
    const { x, y, width, height } = selection;
    top = Math.min(y, y + height) - 48;
    left = Math.min(x, x + width);
  } else {
    left = -100;
    top = -100;
  }

  return (
    <div
      className="absolute top-0 left-0 z-50 flex items-center justify-center gap-1 rounded-full border border-white/10 bg-secondary/90 px-2 py-1 backdrop-blur-xl shadow-2xl transition-all pointer-events-auto"
      style={{ top, left }}
    >
      <button
        className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white transition-all"
        ref={(ref) => {
          if (ref && selectionRefs.current) selectionRefs.current[0] = ref;
        }}
        title="Move Selection"
      >
        <Move className="h-4 w-4" />
      </button>
      <button
        className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white transition-all"
        ref={(ref) => {
          if (ref && selectionRefs.current) selectionRefs.current[1] = ref;
        }}
        title="Duplicate"
      >
        <Copy className="h-4 w-4" />
      </button>
      <button
        className="flex h-8 w-8 items-center justify-center rounded-full text-red-400/80 hover:bg-red-500/20 hover:text-red-400 transition-all"
        ref={(ref) => {
          if (ref && selectionRefs.current) selectionRefs.current[2] = ref;
        }}
        title="Delete Selection"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};

export default SelectionBtns;
