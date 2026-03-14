import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaGamepad, FaCoins, FaPlay, FaStar, FaUsers } from "react-icons/fa";

export default function GameHome() {
  const navigate = useNavigate();

  // ================= STATE =================
  const [gameTokens, setGameTokens] = useState(2450); // total token count
  const [currentLevel, setCurrentLevel] = useState(1); // current level
  const [transactions, setTransactions] = useState([
    { id: 1, type: "Reward", tokens: 200, date: "12 Feb 2026" },
    { id: 2, type: "Withdrawal", tokens: -50, date: "13 Feb 2026" },
    { id: 3, type: "Transfer", tokens: -100, date: "14 Feb 2026" },
    { id: 4, type: "Reward", tokens: 300, date: "15 Feb 2026" },
    { id: 5, type: "Reward", tokens: 400, date: "16 Feb 2026" },
    { id: 6, type: "Transfer", tokens: -75, date: "17 Feb 2026" },
  ]);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const [recentRewards, setRecentRewards] = useState([
    { id: 1, desc: "Completed Level 1", tokens: 200 },
    { id: 2, desc: "Daily Challenge", tokens: 500 },
    { id: 3, desc: "Referral Bonus", tokens: 100 },
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { id: 1, name: "Alice", tokens: 5000 },
    { id: 2, name: "Bob", tokens: 4500 },
    { id: 3, name: "Charlie", tokens: 4000 },
    { id: 4, name: "Diana", tokens: 3500 },
    { id: 5, name: "Eve", tokens: 3000 },
  ]);

  // ================= PAGINATION =================
  const totalPages = Math.ceil(transactions.length / perPage);
  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // ================= TOKEN ANIMATION =================
  const [animatedTokens, setAnimatedTokens] = useState(gameTokens);
  useEffect(() => {
    let start = animatedTokens;
    const end = gameTokens;
    if (start === end) return;
    const step = Math.max(1, (end - start) / 20);
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        setAnimatedTokens(end);
        clearInterval(interval);
      } else setAnimatedTokens(Math.floor(start));
    }, 50);
    return () => clearInterval(interval);
  }, [gameTokens]);

  // ================= RENDER =================
  return (
    <div className="relative p-6 flex-1 min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">

      {/* ===== HEADER ===== */}
<div className="mb-10 flex items-center justify-between">
  <h1 className="text-3xl font-extrabold text-blue-400 px-5">
    Play & Earn
  </h1>

  <button
    onClick={() => navigate("/dashboard")}
    className="bg-purple-600 hover:bg-purple-900 px-4 py-2 rounded-lg font-semibold transition hover:scale-105 active:scale-95"
  >
  Back
  </button>
</div>

      {/* ===== GAME TOKEN BOX ===== */}
      <div className="mb-10 max-w-[470px]">
        <div className="relative bg-gray-800/80 backdrop-blur-md border border-purple-500/30 rounded-2xl w-full  shadow-[0_0_40px_rgba(168,85,247,0.25)]  mt-6 hover:shadow-purple-500/40 transition flex justify-between items-center p-9">
          <div>
            <div className="flex gap-2 text-purple-400 mb-2">
              <FaCoins />
              <p className="text-sm font-medium">Game Tokens</p>
            </div>
            <p className="text-4xl font-extrabold tracking-tight">{animatedTokens.toLocaleString()}</p>
          </div>
          <button
            onClick={() => navigate("/game/wallet")}
            className="mt-4 w-36 md:px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition hover:scale-105 active:scale-95 px-2"
          >
            View Wallet
          </button>
        </div>

        
      </div>

       {/* <div className="mt-10 mb-5">
        <h1 className="text-3xl font-extrabold text-blue-400 px-5">
          Game Level
        </h1>
      </div> */}

      {/* ===== CURRENT LEVEL ===== */}
      <div className="mb-10 mt-10 max-w-lg relative mx-auto">
        <div
          className="rounded-3xl p-5 shadow-xl cursor-pointer transition hover:scale-[1.02]"
          style={{
            background: "linear-gradient(#c1b3e6, #59168b, #2b2e7f , #5b49c0)",
          }}
          onClick={() => navigate(`/game/play/${currentLevel}`)}
        >
          <div className="flex  flex-col">
            <div>
              <p className="text-xl font-bold mb-1 text-center ">Current Level</p>
              <div className="flex flex-row-reverse justify-between py-3">
                 <div className="flex gap-3">
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
        </div>
    
              <p className="text-2xl mb-3 font-extrabold text-white/80">Level {currentLevel}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/30 px-5 py-2 rounded-lg">
              <FaPlay size={20} />
              <span className="font-bold text-white text-center">Play Game</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== DAILY CHALLENGE ===== */}
      <div className=" w-full p-6 mb-2 rounded-2xl bg-purple-900/40 shadow-lg flex items-center justify-between">
        <p className="font-bold text-lg">Complete today's challenge to earn 5000 tokens!</p>
        <div className="flex gap-3">
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
        </div>
      </div>

      {/* ===== RECENT REWARDS + LEADERBOARD ===== */}
      <div className="mb-8 flex flex-col md:flex-row gap-6 w-full">
        {/* Recent Rewards */}
        <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] p-4 mt-6 ">
          <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4">  <FaCoins /> Recent Rewards</h2>
          {recentRewards.map((r) => (
            <div key={r.id} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10 mt-5">
              <span>{r.desc}</span>
              <span className="font-extrabold text-purple-300">+{r.tokens}</span>
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="w-full flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] p-4 mt-6 ">
          <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4"> <FaUsers /> Top Levels Leaders</h2>
          {leaderboard.map((user, idx) => (
            <div key={user.id} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10 mt-2">
              <span>{idx + 1}. {user.name}</span>
              <span className="font-extrabold text-purple-300">{user.tokens}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== TRANSACTIONS ===== */}
      <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] p-4 mt-6 ">
        <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4">Transaction History</h2>
        <table className="w-full text-sm">
          <thead className="text-white/60 border-b border-gray-700">
            <tr>
              <th className="text-left py-2">Type</th>
              <th className="text-left py-2">Tokens</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map((tx) => (
              <tr key={tx.id} className="border-b border-gray-800">
                <td className="py-2">{tx.type}</td>
                <td className={`py-2 ${tx.tokens > 0 ? "text-green-400" : "text-red-400"}`}>
                  {tx.tokens > 0 ? `+${tx.tokens}` : tx.tokens}
                </td>
                <td className="py-2">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              className={`px-3 py-1 rounded ${currentPage === idx + 1 ? "bg-purple-600" : "bg-gray-700/50"}`}
              onClick={() => setCurrentPage(idx + 1)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}