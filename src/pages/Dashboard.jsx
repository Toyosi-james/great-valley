import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";
import HistoryTable from "../components/HistoryTable";

export default function Dashboard() {
  const navigate = useNavigate();

  const [userData] = useState({
    name: "User",

    // BACKEND READY BALANCES
    mainBalance: 0,
    referralBalance: 0,
    gameTokenBalance: 0,

    // TRANSACTION HISTORY
    transactionHistory: [
      {
        type: "Deposit",
        source: "Referral",
        amount: "₦1000",
        date: "2026-02-01",
      },
      {
        type: "Withdrawal",
        source: "Game",
        amount: "₦500",
        date: "2026-02-03",
      },
    ],
  });

  return (
    <div className="p-6 pt-10 overflow-y-auto flex-1 bg-gradient-to-br from-gray-950 via-gray-900 to-black min-h-screen text-white">

      {/* HEADER */}
      <h1 className="text-3xl font-extrabold mb-5 text-blue-400">
        Welcome, {userData.name}
      </h1>

      {/* BALANCE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

        <DashboardCard
          title="Main Balance"
          value={`₦${userData.mainBalance}`}
        />

        <DashboardCard
          title="Referral Balance"
          value={`₦${userData.referralBalance}`}
        />

        <DashboardCard
          title="Game Token Balance"
          value={`₦${userData.gameTokenBalance}`}
        />

      </div>

      {/* MAIN WITHDRAW BUTTON */}
      <div className="mb-8 flex items-center justify-center">
        <button
          onClick={() => navigate("/dashboard/withdrawal")}
          className="w-full  py-3 rounded-xl font-semibold  bg-purple-600 hover:bg-purple-700 transition hover:scale-[1.02]"
        >
          Withdraw from Main Balance
        </button>
      </div>

      {/* QUICK ACTIONS */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">

        <button
          onClick={() => navigate("/game")}
          className="bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition hover:scale-105"
        >
          Go to Game
        </button>

        <button
          onClick={() => navigate("/referral")}
          className="bg-emerald-600 hover:bg-emerald-700 py-3 rounded-xl font-semibold transition hover:scale-105"
        >
          Go to Referral
        </button>

      </div> */}

      {/* TRANSACTION HISTORY */}
      <section className="bg-white/3 backdrop-blur-lg border border-white/10 rounded-2xl p-5">

        <h2 className="text-lg font-semibold mb-4 text-blue-400">
          Transaction History
        </h2>

        <HistoryTable data={userData.transactionHistory} />

      </section>

    </div>
  );
}