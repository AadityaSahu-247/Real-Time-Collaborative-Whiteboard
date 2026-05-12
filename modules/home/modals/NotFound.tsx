import { AlertTriangle, X } from "lucide-react";

import { useModal } from "@/common/recoil/modal";

const NotFoundModal = ({ id }: { id: string }) => {
  const { closeModal } = useModal();

  return (
    <div className="relative flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-secondary/90 p-8 backdrop-blur-xl text-white shadow-2xl">
      <button
        onClick={closeModal}
        className="absolute top-4 right-4 rounded-xl p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-all"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 text-red-400">
        <AlertTriangle className="h-7 w-7" />
      </div>

      <h2 className="text-center font-poppins text-lg font-bold text-white/90">
        Room Unavailable
      </h2>
      <p className="mt-2 text-center text-sm text-white/60 font-inter leading-relaxed">
        The workspace <span className="font-semibold text-neon">&quot;{id}&quot;</span> does not exist or has reached its maximum collaborative limit.
      </p>

      <button
        onClick={closeModal}
        className="mt-6 w-full rounded-xl bg-white/10 py-2.5 font-semibold text-white hover:bg-white/20 transition-all text-sm border border-white/5"
      >
        Dismiss
      </button>
    </div>
  );
};

export default NotFoundModal;
