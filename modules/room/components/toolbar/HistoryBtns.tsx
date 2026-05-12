import { Undo2, Redo2 } from "lucide-react";

import { useMyMoves } from "@/common/recoil/room";
import { useSavedMoves } from "@/common/recoil/savedMoves";

import { useRefs } from "../../hooks/useRefs";

const HistoryBtns = () => {
  const { redoRef, undoRef } = useRefs();

  const { myMoves } = useMyMoves();
  const savedMoves = useSavedMoves();

  return (
    <>
      {/* Undo Action */}
      <div className="group relative">
        <button
          className="btn-icon hover:text-white"
          ref={undoRef}
          disabled={!myMoves.length}
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Undo Move
        </span>
      </div>

      {/* Redo Action */}
      <div className="group relative">
        <button
          className="btn-icon hover:text-white"
          ref={redoRef}
          disabled={!savedMoves.length}
        >
          <Redo2 className="h-4 w-4" />
        </button>
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Redo Move
        </span>
      </div>
    </>
  );
};

export default HistoryBtns;
