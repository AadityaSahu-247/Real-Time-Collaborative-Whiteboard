import { useEffect } from "react";

import { MousePointer2, Pencil, Eraser } from "lucide-react";

import { useOptions, useSetSelection } from "@/common/recoil/options";

const ModePicker = () => {
  const [options, setOptions] = useOptions();
  const { clearSelection } = useSetSelection();

  useEffect(() => {
    clearSelection();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.mode]);

  return (
    <>
      {/* Pencil / Draw Mode */}
      <div className="group relative">
        <button
          className={`btn-icon ${
            options.mode === "draw"
              ? "!bg-accent !text-white shadow-md shadow-accent/40"
              : "hover:text-white"
          }`}
          onClick={() => {
            setOptions((prev) => ({
              ...prev,
              mode: "draw",
            }));
          }}
        >
          <Pencil className="h-4 w-4" />
        </button>
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Draw (Pencil)
        </span>
      </div>

      {/* Eraser Mode */}
      <div className="group relative">
        <button
          className={`btn-icon ${
            options.mode === "eraser"
              ? "!bg-accent !text-white shadow-md shadow-accent/40"
              : "hover:text-white"
          }`}
          onClick={() => {
            setOptions((prev) => ({
              ...prev,
              mode: "eraser",
            }));
          }}
        >
          <Eraser className="h-4 w-4" />
        </button>
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Eraser
        </span>
      </div>

      {/* Selection Mode */}
      <div className="group relative">
        <button
          className={`btn-icon ${
            options.mode === "select"
              ? "!bg-accent !text-white shadow-md shadow-accent/40"
              : "hover:text-white"
          }`}
          onClick={() => {
            setOptions((prev) => ({
              ...prev,
              mode: "select",
            }));
          }}
        >
          <MousePointer2 className="h-4 w-4" />
        </button>
        <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
          Select Tool
        </span>
      </div>
    </>
  );
};

export default ModePicker;
