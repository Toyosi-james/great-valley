import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaExchangeAlt,
  FaUserCog,
  FaCog,
  FaGamepad,
  FaArrowLeft,
  FaMoneyBillWave,
  FaLock
} from "react-icons/fa";
import { useState } from "react";
import SetPinModal from "../components/SetPinModal";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors";

  const [showPinModal, setShowPinModal] = useState(false);
  const [hasPin, setHasPin] = useState(false); // backend will determine this

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/50 z-20 transition-opacity md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleSidebar}
      ></div>

      <aside
        className={`
          fixed top-0 left-0 md:static md:flex
          bg-gradient-to-br from-gray-950 via-gray-900 to-black
          text-white p-6 flex flex-col gap-6 shadow-xl
          z-30 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          w-full sm:w-64
          h-[60vh] md:h-full
        `}
      >
        <h2 className="text-xs uppercase tracking-wider text-gray-400">
          Dashboard
        </h2>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2 mt-2">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
          >
            <FaHome /> Overview
          </NavLink>

          <NavLink
            to="/dashboard/withdrawal"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
          >
            <FaMoneyBillWave /> Withdrawal
          </NavLink>

          <NavLink
            to="/dashboard/transactions"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
          >
            <FaExchangeAlt /> Transactions
          </NavLink>

          <NavLink
            to="/dashboard/profile-settings"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
          >
            <FaUserCog /> Profile Settings
          </NavLink>

          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) =>
              `${linkClass} ${
                isActive
                  ? "bg-gray-800/70 text-white"
                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
              }`
            }
          >
            <FaCog /> Settings
          </NavLink>

          {/* SET WITHDRAWAL PIN — inline small text, no background */}
          {!hasPin && (
            <p
              onClick={() => setShowPinModal(true)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white cursor-pointer mt-2"
            >
              <FaLock /> Set Withdrawal PIN
            </p>
          )}
        </nav>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3 mt-4">
          <NavLink
            to="/game"
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-xl font-semibold transition hover:scale-105"
          >
            <FaGamepad /> Play Game
          </NavLink>

          <NavLink
            to="/referral/overview"
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-xl font-semibold transition hover:scale-105"
          >
            <FaUsers /> Check Referral
          </NavLink>
        </div>

        
        {/* <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 mt-auto bg-gray-700/80 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold text-sm transition hover:scale-105 hidden"
        >
          <FaArrowLeft /> Back
        </button> */}
      </aside>

      {/* PIN MODAL */}
      {showPinModal && (
        <SetPinModal
          close={() => setShowPinModal(false)}
          onSuccess={() => {
            setHasPin(true);
            setShowPinModal(false);
          }}
        />
      )}
    </>
  );
}