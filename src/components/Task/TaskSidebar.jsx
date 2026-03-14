import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaArrowLeft, FaHistory, FaMoneyBillWave, FaUsers, FaGamepad, FaExchangeAlt, FaBars } from "react-icons/fa";

export default function TaskSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors";

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* MOBILE HAMBURGER BUTTON */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-5 right-5 z-50 text-white text-xl "
      >
        <FaBars />
      </button>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleSidebar}
      ></div>

      <aside
        className={`
          bg-gradient-to-br from-gray-950 via-gray-900 to-black
          text-white flex flex-col p-6 gap-6 shadow-xl
          overflow-y-auto
          
          transform transition-transform duration-300
          
          fixed md:fixed top-0 left-0 z-50
          
          w-full md:w-64
          
          md:h-screen
          
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2 mt-4">
          <NavLink
            to="/referral/overview"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            <FaUsers /> Overview
          </NavLink>

          <NavLink
            to="/referral/referral-history"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            <FaHistory /> Referral History
          </NavLink>

          <NavLink
            to="/referral/withdrawal"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            <FaMoneyBillWave /> Withdraw
          </NavLink>

          <NavLink
            to="/referral/transaction"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            <FaExchangeAlt /> Transaction Details
          </NavLink>
        </nav>

        {/* PLAY GAME BUTTON */}
        <NavLink
          to="/game"
          className="flex items-center gap-2 mt-4 bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-xl font-semibold transition hover:scale-105"
          onClick={() => setIsOpen(false)}
        >
          <FaGamepad /> Play Game
        </NavLink>

        {/* BACK BUTTON */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 mt-auto bg-gray-700/80 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold text-sm transition hover:scale-105"
        >
          <FaArrowLeft /> Back
        </button>
      </aside>
    </>
  );
}