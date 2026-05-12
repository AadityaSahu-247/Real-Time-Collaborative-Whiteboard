import { useEffect } from "react";

import { X } from "lucide-react";

import { useBackground, useSetBackground } from "@/common/recoil/background";
import { useModal } from "@/common/recoil/modal";

const BackgroundModal = () => {
  const { closeModal } = useModal();
  const setBackground = useSetBackground();
  const bg = useBackground();

  useEffect(() => closeModal, [bg, closeModal]);

  const renderBg = (
    ref: HTMLCanvasElement | null,
    mode: "dark" | "light",
    lines: boolean
  ) => {
    const ctx = ref?.getContext("2d");
    if (ctx) {
      ctx.fillStyle = mode === "dark" ? "#0f172a" : "#f8fafc";
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

      if (lines) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = mode === "dark" ? "#334155" : "#e2e8f0";
        for (let i = 0; i < ctx.canvas.height; i += 12) {
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(ctx.canvas.width, i);
          ctx.stroke();
        }

        for (let i = 0; i < ctx.canvas.width; i += 12) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, ctx.canvas.height);
          ctx.stroke();
        }
      }
    }
  };

  return (
    <div className="relative flex max-w-2xl flex-col items-center rounded-3xl border border-white/10 bg-secondary/95 p-8 backdrop-blur-2xl text-white shadow-2xl">
      <button
        onClick={closeModal}
        className="absolute top-5 right-5 rounded-xl p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-all"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="mb-2 text-center">
        <h2 className="font-poppins text-xl font-bold tracking-wide text-white/90">
          Canvas Theme & Grid
        </h2>
        <p className="text-xs text-white/50 font-inter mt-1">
          Select an aesthetic workspace preset. Applies globally in real-time.
        </p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {/* Dark with Grid */}
        <div className="group flex flex-col items-center gap-2">
          <div className="overflow-hidden rounded-2xl border-2 border-white/10 transition-all duration-200 group-hover:border-neon group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-neon/20">
            <canvas
              className="h-36 w-48 cursor-pointer block"
              tabIndex={0}
              width={192}
              height={144}
              onClick={() => setBackground("dark", true)}
              ref={(ref) => renderBg(ref, "dark", true)}
            />
          </div>
          <span className="text-xs font-semibold text-white/70 font-inter group-hover:text-neon">
            Midnight Grid
          </span>
        </div>

        {/* Light with Grid */}
        <div className="group flex flex-col items-center gap-2">
          <div className="overflow-hidden rounded-2xl border-2 border-white/10 transition-all duration-200 group-hover:border-neon group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-neon/20">
            <canvas
              className="h-36 w-48 cursor-pointer block"
              tabIndex={0}
              width={192}
              height={144}
              onClick={() => setBackground("light", true)}
              ref={(ref) => renderBg(ref, "light", true)}
            />
          </div>
          <span className="text-xs font-semibold text-white/70 font-inter group-hover:text-neon">
            Snow Grid
          </span>
        </div>

        {/* Dark Solid */}
        <div className="group flex flex-col items-center gap-2">
          <div className="overflow-hidden rounded-2xl border-2 border-white/10 transition-all duration-200 group-hover:border-neon group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-neon/20">
            <canvas
              className="h-36 w-48 cursor-pointer block"
              tabIndex={0}
              width={192}
              height={144}
              onClick={() => setBackground("dark", false)}
              ref={(ref) => renderBg(ref, "dark", false)}
            />
          </div>
          <span className="text-xs font-semibold text-white/70 font-inter group-hover:text-neon">
            Midnight Solid
          </span>
        </div>

        {/* Light Solid */}
        <div className="group flex flex-col items-center gap-2">
          <div className="overflow-hidden rounded-2xl border-2 border-white/10 transition-all duration-200 group-hover:border-neon group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-neon/20">
            <canvas
              className="h-36 w-48 cursor-pointer block"
              tabIndex={0}
              width={192}
              height={144}
              onClick={() => setBackground("light", false)}
              ref={(ref) => renderBg(ref, "light", false)}
            />
          </div>
          <span className="text-xs font-semibold text-white/70 font-inter group-hover:text-neon">
            Snow Solid
          </span>
        </div>
      </div>
    </div>
  );
};

export default BackgroundModal;
