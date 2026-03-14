import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCoins, FaGift } from "react-icons/fa";

export default function GameWallet() {
  const navigate = useNavigate();

  // ================= STATE =================
  const [gameTokens, setGameTokens] = useState(0);
  const [animatedTokens, setAnimatedTokens] = useState(0);
  const [recentRewards, setRecentRewards] = useState([]);

  // stats
  const [stats, setStats] = useState({
    earned: 0,
    withdrawn: 0,
    transferred: 0,
  });

  // ================= FETCH WALLET =================
  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const res = await fetch("/api/wallet");
        const data = await res.json();

        setGameTokens(data.tokens);
        setRecentRewards(data.recentRewards || []);
        setStats(data.stats || { earned: 0, withdrawn: 0, transferred: 0 });
      } catch (err) {
        console.warn("Backend not ready. Using mock data.");
        setGameTokens(2450);
        setRecentRewards([
          { id: 1, desc: "Completed Level 1", tokens: 200 },
          { id: 2, desc: "Daily Challenge", tokens: 500 },
        ]);
        setStats({ earned: 5200, withdrawn: 300, transferred: 150 });
      }
    };
    fetchWallet();
  }, []);

  // ================= TOKEN ANIMATION =================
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

  // ================= HELPERS =================
  const TOKEN_RATE = 0.5;

  const convertToCash = (tokens) => {
    return (Number(tokens || 0) * TOKEN_RATE).toLocaleString();
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-6">
      <div className="w-full space-y-8">

        {/* ===== HEADER ===== */}
        <h1 className="text-3xl font-extrabold text-blue-400">My Wallet</h1>

        {/* ===== WALLET BALANCE ===== */}
        <div className="max-w-xl p-6 rounded-2xl bg-gray-800/80 backdrop-blur-md border border-purple-500/30 shadow-[0_0_40px_rgba(168,85,247,0.25)] flex justify-between items-center">
          <div>
            <div className="flex gap-2 text-purple-400 mb-2 items-center">
              <FaCoins />
              <p className="text-sm font-medium">Total Tokens</p>
            </div>
            <p className="text-4xl font-extrabold">
              {animatedTokens.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">
              ≈ ₦{convertToCash(animatedTokens)}
            </p>
          </div>

          {/* ✅ NEW WITHDRAW BUTTON */}
          <button
            onClick={() => navigate("/game/withdraw")}
            className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition hover:scale-105"
          >
            Withdraw
          </button>
        </div>

        {/* ===== STATS CARDS ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20">
          {[
            { label: "Total Earned", value: stats.earned },
            { label: "Total Withdrawn", value: stats.withdrawn },
            { label: "Total Transferred", value: stats.transferred },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-purple-500/30 shadow-[0_0_40px_rgba(168,85,247,0.25)]"
            >
              <p className="text-xs text-white/60">{item.label}</p>
              <p className="text-2xl font-extrabold text-purple-300">
                {item.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* ===== DAILY CHALLENGE ===== */}
      

        {/* ===== RECENT REWARDS ===== */}
        <div className="w-full max-w-3xl mx-auto p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] mt-32">
          <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 ">
            <FaCoins /> Recent Rewards
          </h2>

          {recentRewards.map((r) => (
            <div
              key={r.id}
              className="flex justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10 mt-2"
            >
              <span>{r.desc}</span>
              <span className="font-extrabold text-purple-300">
                +{r.tokens}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}