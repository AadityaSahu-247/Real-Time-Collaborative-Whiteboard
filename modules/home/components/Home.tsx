import { FormEvent, useEffect, useState } from "react";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Plus, Users, Layers, ShieldCheck } from "lucide-react";
import { useRouter } from "next/router";

import { socket } from "@/common/lib/socket";
import { useModal } from "@/common/recoil/modal";
import { useSetRoomId } from "@/common/recoil/room";

import NotFoundModal from "../modals/NotFound";

const Home = () => {
  const { openModal } = useModal();
  const setAtomRoomId = useSetRoomId();

  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  const router = useRouter();

  useEffect(() => {
    socket.on("created", (roomIdFromServer) => {
      setAtomRoomId(roomIdFromServer);
      router.push(roomIdFromServer);
    });

    const handleJoinedRoom = (roomIdFromServer: string, failed?: boolean) => {
      if (!failed) {
        setAtomRoomId(roomIdFromServer);
        router.push(roomIdFromServer);
      } else {
        openModal(<NotFoundModal id={roomId} />);
      }
    };

    socket.on("joined", handleJoinedRoom);

    return () => {
      socket.off("created");
      socket.off("joined", handleJoinedRoom);
    };
  }, [openModal, roomId, router, setAtomRoomId]);

  useEffect(() => {
    socket.emit("leave_room");
    setAtomRoomId("");
  }, [setAtomRoomId]);

  const handleCreateRoom = () => {
    if (!username.trim()) return;
    socket.emit("create_room", username);
  };

  const handleJoinRoom = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!username.trim() || !roomId.trim()) return;
    socket.emit("join_room", roomId, username);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-bg font-poppins text-white">
      {/* Background glowing orbs */}
      <div className="absolute top-10 left-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-neon/10 blur-[120px] pointer-events-none" />

      {/* Modern Top Navbar */}
      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 bg-secondary/40 px-8 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-accent to-neon shadow-lg shadow-accent/20">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <span className="font-poppins text-xl font-bold tracking-wide">
            Nova<span className="text-neon">Board</span>
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-white/70">
          <span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 border border-white/5 text-xs text-neon">
            <Sparkles className="h-3 w-3" /> Real-Time Sync
          </span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero Container */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Column: Headings & Value Prop */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 border border-accent/20 text-sm font-semibold text-accent">
              <Users className="h-4 w-4" /> Infinite Collaborative Workspace
            </div>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Where teams <br />
              <span className="bg-gradient-to-r from-neon via-sky-300 to-accent bg-clip-text text-transparent">
                ideate together.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/60 font-inter leading-relaxed">
              Experience the next-gen real-time whiteboard built for highly efficient remote engineering teams, designers, and fast-growing startups.
            </p>

            {/* Feature lists */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-white/70 font-inter">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-neon" /> Multi-user low latency
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-neon" /> Smooth glass overlays
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-neon" /> Endless Canvas & Grid
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-neon" /> Rich vector tools
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Join / Create Portal Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Global Username Input Card */}
            <div className="rounded-2xl border border-white/10 bg-secondary/60 p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-accent to-neon" />
              <label className="block text-sm font-semibold text-white/90 mb-2">
                1. Choose Your Identity
              </label>
              <input
                className="input text-lg font-medium"
                id="username-input"
                placeholder="Enter display name..."
                value={username}
                onChange={(e) => setUsername(e.target.value.slice(0, 15))}
              />
              {!username.trim() && (
                <p className="mt-2 text-xs text-amber-400/80">
                  * Name required to join or create rooms.
                </p>
              )}
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Join Existing Room */}
              <form
                onSubmit={handleJoinRoom}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-secondary/40 p-6 backdrop-blur-md transition-all hover:border-white/20"
              >
                <div>
                  <label className="block text-sm font-semibold text-white/90 mb-2">
                    2A. Join Room
                  </label>
                  <input
                    className="input text-sm"
                    id="room-id"
                    placeholder="Paste Room ID..."
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                  />
                </div>
                <button
                  className="btn mt-4 w-full justify-center disabled:opacity-50 disabled:hover:scale-100"
                  type="submit"
                  disabled={!username.trim() || !roomId.trim()}
                >
                  Join Board <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* Create New Room Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-secondary/40 p-6 backdrop-blur-md transition-all hover:border-white/20">
                <div>
                  <label className="block text-sm font-semibold text-white/90 mb-2">
                    2B. New Workspace
                  </label>
                  <p className="text-xs text-white/50 mb-4 leading-relaxed font-inter">
                    Generate a secure, random board ID instantly to invite your collaborators.
                  </p>
                </div>
                <button
                  className="btn w-full justify-center !bg-white/10 !text-white hover:!bg-white/20 !shadow-none border border-white/10 disabled:opacity-50 disabled:hover:scale-100"
                  onClick={handleCreateRoom}
                  disabled={!username.trim()}
                >
                  <Plus className="h-4 w-4 text-neon" /> Launch Space
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Home;
