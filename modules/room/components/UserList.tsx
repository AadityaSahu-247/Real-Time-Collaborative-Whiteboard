import { motion } from "framer-motion";

import { useRoom } from "@/common/recoil/room";

const UserList = () => {
  const { users } = useRoom();

  return (
    <div className="absolute top-4 right-4 z-40 flex items-center gap-1 sm:right-6 pointer-events-auto">
      {/* Subtle indicator of live count */}
      <div className="mr-2 hidden rounded-full bg-secondary/80 px-2.5 py-1 text-xs font-semibold text-white/70 border border-white/5 backdrop-blur-md md:block">
        {users.size} {users.size === 1 ? "Active" : "Active"}
      </div>

      <div className="flex items-center">
        {[...users.keys()].map((userId, index) => {
          const user = users.get(userId);
          const initial = user?.name ? user.name.charAt(0).toUpperCase() : "A";

          return (
            <motion.div
              key={userId}
              initial={{ scale: 0, x: 20 }}
              animate={{ scale: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.15, zIndex: 50 }}
              className="group relative flex h-9 w-9 select-none items-center justify-center rounded-full border-2 border-secondary font-poppins text-sm font-bold text-white shadow-md cursor-pointer transition-all md:h-10 md:w-10 md:text-base"
              style={{
                backgroundColor: user?.color || "#7c3aed",
                marginLeft: index !== 0 ? "-0.75rem" : 0,
              }}
            >
              {initial}

              {/* Hover Tooltip */}
              <span className="absolute top-full mt-2 hidden rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap backdrop-blur-md z-50">
                {user?.name || "Anonymous"}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default UserList;
