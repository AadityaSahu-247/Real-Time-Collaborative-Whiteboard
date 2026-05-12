import { Layers, Radio } from "lucide-react";

import { useRoom } from "@/common/recoil/room";

import RoomContextProvider from "../context/Room.context";
import Canvas from "./board/Canvas";
import MousePosition from "./board/MousePosition";
import MousesRenderer from "./board/MousesRenderer";
import MoveImage from "./board/MoveImage";
import SelectionBtns from "./board/SelectionBtns";
import Chat from "./chat/Chat";
import NameInput from "./NameInput";
import ToolBar from "./toolbar/ToolBar";
import UserList from "./UserList";

const Room = () => {
  const room = useRoom();

  if (!room.id) return <NameInput />;

  return (
    <RoomContextProvider>
      <div className="relative h-screen w-screen overflow-hidden bg-bg font-poppins select-none">
        {/* Top Floating Glass Header */}
        <header className="absolute top-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-6 rounded-2xl border border-white/10 bg-secondary/80 px-6 py-3 backdrop-blur-md shadow-lg pointer-events-auto">
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-accent to-neon shadow-sm shadow-accent/50">
              <Layers className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-bold tracking-wide text-white hidden sm:inline">
              Nova<span className="text-neon">Board</span>
            </span>
          </div>

          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          {/* Active Workspace Tag */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50 font-inter">Room Code:</span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs font-semibold text-neon border border-white/5 select-all">
              {room.id}
            </span>
          </div>

          <div className="h-4 w-px bg-white/10" />

          {/* Live Indicator */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span className="hidden md:inline">Live Connected</span>
          </div>
        </header>

        {/* User Avatars Overlay */}
        <UserList />

        {/* Floating Sidebar Toolbar */}
        <ToolBar />

        {/* Canvas overlays & actions */}
        <SelectionBtns />
        <MoveImage />

        {/* Core Multi-Touch/Mouse HTML5 Canvas */}
        <Canvas />

        {/* Peer Pointers & Coordinates */}
        <MousePosition />
        <MousesRenderer />

        {/* Collapsible Modern Chat Drawer */}
        <Chat />
      </div>
    </RoomContextProvider>
  );
};

export default Room;
