import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaBell } from "react-icons/fa";
import { useState, useEffect } from "react";
import socket from "../socket";

export default function Navbar({ userName = "user", toggleSidebar }) {

  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);

  // Real-time notification listener
  useEffect(() => {

    socket.on("newNotification", (data) => {
      setNotifications((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("newNotification");
    };

  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-8 py-4 
    bg-gradient-to-br from-gray-950 via-gray-900 to-black
    border-b border-gray-800 shadow-xl">

      {/* Left: Hamburger + Brand */}
      <div className="flex items-center gap-4">

        {/* Hamburger */}
        <button
          onClick={toggleSidebar}
          className="md:hidden text-white text-xl p-2 rounded-lg hover:bg-gray-800/50 transition"
        >
          <FaBars />
        </button>

        {/* Brand */}
         <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent tracking-tight">
    Great Valley
  </h1>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 relative">

        {/* Notification Bell */}
        <button
          onClick={() => navigate("/notifications")}
          className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition"
        >
          <FaBell size={18} />

          {/* Notification Badge */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] text-white px-1.5 py-0.5 rounded-full font-semibold">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Avatar (Clickable) */}
        <button
          onClick={() => navigate("/profile")}
          className="w-9 h-9 rounded-full bg-purple-700 hover:bg-purple-900 border-0 flex items-center justify-center text-sm font-medium text-white hover:bg-gray-700 transition"
        >
          {userName.charAt(0)}
        </button>

        {/* Username */}
        <span className="text-sm text-gray-400 hidden sm:block font-medium">
          {userName}
        </span>

        {/* Logout */}
        <Link
          to="/login"
          className="text-sm text-gray-400 hover:text-white transition font-medium"
        >
          Logout
        </Link>

      </div>

    </nav>
  );
}