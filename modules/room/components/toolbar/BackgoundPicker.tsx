import { LayoutGrid } from "lucide-react";

import { useModal } from "@/common/recoil/modal";

import BackgroundModal from "../../modals/BackgroundModal";

const BackgroundPicker = () => {
  const { openModal } = useModal();

  return (
    <div className="group relative">
      <button
        className="btn-icon hover:text-white"
        onClick={() => openModal(<BackgroundModal />)}
      >
        <LayoutGrid className="h-4 w-4" />
      </button>
      <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
        Canvas Grid/Theme
      </span>
    </div>
  );
};

export default BackgroundPicker;
