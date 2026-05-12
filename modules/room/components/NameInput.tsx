import { FormEvent, useEffect, useState } from "react";

import { motion } from "framer-motion";
import { ArrowRight, User, Layers } from "lucide-react";
import { useRouter } from "next/router";

import { socket } from "@/common/lib/socket";
import { useModal } from "@/common/recoil/modal";
import { useSetRoomId } from "@/common/recoil/room";
import NotFoundModal from "@/modules/home/modals/NotFound";

const NameInput = () => {
  const setRoomId = useSetRoomId();
  const { openModal } = useModal();

  const [name, setName] = useState("");

  const router = useRouter();
  const roomId = (router.query.roomId || "").toString();

  useEffect(() => {
    if (!roomId) return;

    socket.emit("check_room", roomId);

    socket.on("room_exists", (exists) => {
      if (!exists) {
        router.push("/");
      }
    });

    // eslint-disable-next-line consistent-return
    return () => {
      socket.off("room_exists");
    };
  }, [roomId, router]);

  useEffect(() => {
    const handleJoined = (roomIdFromServer: string, failed?: boolean) => {
      if (failed) {
        router.push("/");
        openModal(<NotFoundModal id={roomIdFromServer} />);
      } else setRoomId(roomIdFromServer);
    };

    socket.on("joined", handleJoined);

    return () => {
      socket.off("joined", handleJoined);
    };
  }, [openModal, router, setRoomId]);

  const handleJoinRoom = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    socket.emit("join_room", roomId, name);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-bg px-4 font-poppins text-white overflow-hidden">
      {/* Subtle ambient glows */}
      <div className="absolute top-1/3 left-1/3 h-72 w-72 rounded-full bg-accent/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 h-72 w-72 rounded-full bg-neon/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-secondary/80 p-8 backdrop-blur-2xl shadow-2xl"
      >
        {/* Top visual band */}
        <div className="absolute top-0 left-0 h-1.5 w-full rounded-t-3xl bg-gradient-to-r from-accent to-neon" />

        {/* Branding header */}
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-accent to-neon shadow-lg shadow-accent/30">
            <Layers className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-wide">
            Nova<span className="text-neon">Board</span>
          </h1>
          <p className="mt-1 text-xs text-white/50 font-inter">
            Joining protected workspace
          </p>
          <div className="mt-2 rounded-full bg-white/5 px-3 py-1 border border-white/5 text-xs font-mono text-neon/80">
            ID: {roomId}
          </div>
        </div>

        <form onSubmit={handleJoinRoom} className="flex flex-col gap-6">
          {/* Avatar Preview Placeholder */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary border-2 border-accent/40 shadow-inner">
              {name.trim() ? (
                <span className="text-2xl font-bold text-white uppercase">
                  {name.trim().charAt(0)}
                </span>
              ) : (
                <User className="h-8 w-8 text-white/30" />
              )}
            </div>
            <span className="text-xs text-white/40 font-inter">
              Avatar Preview
            </span>
          </div>

          {/* Input field */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-white/80 uppercase tracking-wider font-inter">
              Display Name
            </label>
            <input
              className="input text-base"
              id="user-name"
              placeholder="e.g. Alex Rivera"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 15))}
              autoFocus
            />
          </div>

          <button
            className="btn w-full justify-center py-3.5 mt-2 disabled:opacity-50 disabled:hover:scale-100"
            type="submit"
            disabled={!name.trim()}
          >
            Enter Workspace <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default NameInput;
