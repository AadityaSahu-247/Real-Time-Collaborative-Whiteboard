import { useEffect, useState } from "react";

import { Copy, Check, Users, X } from "lucide-react";

import { useModal } from "@/common/recoil/modal";
import { useRoom } from "@/common/recoil/room";

const ShareModal = () => {
  const { id } = useRoom();
  const { closeModal } = useModal();

  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => setUrl(window.location.href), []);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex max-w-md flex-col items-center rounded-3xl border border-white/10 bg-secondary/95 p-8 backdrop-blur-2xl text-white shadow-2xl w-full">
      <button
        onClick={closeModal}
        className="absolute top-4 right-4 rounded-xl p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-all"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/20 text-accent">
        <Users className="h-6 w-6" />
      </div>

      <h2 className="font-poppins text-lg font-bold text-white/90">
        Invite Collaborators
      </h2>
      <p className="mt-1 text-center text-xs text-white/60 font-inter leading-relaxed">
        Anyone with this link or room code can join your whiteboard instantly.
      </p>

      {/* Code capsule */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-1.5 border border-white/5">
        <span className="text-[10px] text-white/40 uppercase font-inter font-semibold tracking-wider">
          Code:
        </span>
        <span className="font-mono text-xs font-bold text-neon select-all">
          {id}
        </span>
      </div>

      {/* Copy link bar */}
      <div className="relative mt-5 flex w-full items-center">
        <input
          type="text"
          value={url}
          readOnly
          className="input !pr-28 text-xs font-mono text-white/80 select-all"
        />
        <button
          className="absolute right-1 top-1 bottom-1 flex items-center gap-1.5 rounded-lg bg-accent px-4 font-semibold text-white transition-all hover:bg-accent/90 active:scale-95 text-xs"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-300" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Copy
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ShareModal;
