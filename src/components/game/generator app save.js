import { useEffect, useState } from "react";
import { FaCoins, FaArrowUp, FaArrowDown, FaGift, FaStar } from "react-icons/fa";

export default function GameWallet() {
  // ================= STATE =================
  const [gameTokens, setGameTokens] = useState(0);
  const [animatedTokens, setAnimatedTokens] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferRecipient, setTransferRecipient] = useState("");
  const [convertAmount, setConvertAmount] = useState("");
  const [recentRewards, setRecentRewards] = useState([]);
  const [filterType, setFilterType] = useState("All");

  // ================= PAGINATION =================
  const filteredTransactions = filterType === "All" 
    ? transactions 
    : transactions.filter(tx => tx.type.includes(filterType));
  const totalPages = Math.ceil(filteredTransactions.length / perPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // ================= FETCH WALLET =================
  const fetchWallet = async () => {
    try {
      const res = await fetch("/api/wallet");
      const data = await res.json();
      setGameTokens(data.tokens);
      setTransactions(data.transactions);
      setRecentRewards(data.recentRewards || []);
    } catch (err) {
      console.warn("Backend not ready. Using mock data.");
      setGameTokens(2450);
      setTransactions([
        { id: 1, type: "Reward", tokens: 200, date: "12 Feb 2026", status: "completed" },
        { id: 2, type: "Withdrawal", tokens: -50, date: "13 Feb 2026", status: "completed" },
        { id: 3, type: "Transfer", tokens: -100, date: "14 Feb 2026", status: "pending" },
      ]);
      setRecentRewards([
        { id: 1, desc: "Completed Level 1", tokens: 200 },
        { id: 2, desc: "Daily Challenge", tokens: 500 },
      ]);
    }
  };

  useEffect(() => {
    fetchWallet();
    const interval = setInterval(fetchWallet, 60000); // refresh every 60s
    return () => clearInterval(interval);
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

  // ================= ACTION HANDLERS =================
  const handleWithdraw = async () => {
    if (!withdrawAmount) return;
    try {
      const res = await fetch("/api/wallet/withdraw", {
        method: "POST",
        body: JSON.stringify({ amount: Number(withdrawAmount) }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setGameTokens(prev => prev - Number(withdrawAmount));
        setTransactions(prev => [
          { id: Date.now(), type: "Withdrawal", tokens: -Number(withdrawAmount), date: new Date().toLocaleDateString(), status: "completed" },
          ...prev,
        ]);
        setWithdrawAmount("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTransfer = async () => {
    if (!transferAmount || !transferRecipient) return;
    try {
      const res = await fetch("/api/wallet/transfer", {
        method: "POST",
        body: JSON.stringify({ recipient: transferRecipient, amount: Number(transferAmount) }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setGameTokens(prev => prev - Number(transferAmount));
        setTransactions(prev => [
          { id: Date.now(), type: `Transfer to ${transferRecipient}`, tokens: -Number(transferAmount), date: new Date().toLocaleDateString(), status: "completed" },
          ...prev,
        ]);
        setTransferAmount("");
        setTransferRecipient("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleConvert = async () => {
    if (!convertAmount) return;
    try {
      const res = await fetch("/api/wallet/convert", {
        method: "POST",
        body: JSON.stringify({ amount: Number(convertAmount) }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setGameTokens(prev => prev - Number(convertAmount));
        setTransactions(prev => [
          { id: Date.now(), type: `Convert to Cash`, tokens: -Number(convertAmount), date: new Date().toLocaleDateString(), status: "completed" },
          ...prev,
        ]);
        setConvertAmount("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-6 flex flex-col flex-1">

      {/* ===== HEADER ===== */}
      <h1 className="text-3xl font-extrabold text-blue-400 mb-8">My Wallet</h1>

      {/* ===== TOTAL TOKENS BOX ===== */}
      <div className="w-full max-w-lg mb-10 p-6 rounded-2xl bg-gray-800/80 backdrop-blur-md border border-purple-500/30 shadow-[0_0_40px_rgba(168,85,247,0.25)] flex justify-between items-center">
        <div>
          <div className="flex gap-2 text-purple-400 mb-2 items-center">
            <FaCoins />
            <p className="text-sm font-medium">Total Tokens</p>
          </div>
          <p className="text-4xl font-extrabold tracking-tight">{animatedTokens.toLocaleString()}</p>
        </div>
      </div>

      {/* ===== ACTIONS ===== */}
      <div className="w-full max-w-lg flex flex-col md:flex-row gap-4 mb-10">
        {/* Withdraw */}
        <div className="flex-1 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lg flex flex-col gap-3">
          <p className="font-bold text-yellow-300 flex items-center gap-2"><FaArrowDown /> Withdraw Tokens</p>
          <input
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            placeholder="Amount"
            className="p-2 rounded-lg bg-gray-700/50 border border-gray-600 text-white"
          />
          <button
            onClick={handleWithdraw}
            className="mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition hover:scale-105"
          >
            Withdraw
          </button>
        </div>

        {/* Transfer */}
        <div className="flex-1 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lg flex flex-col gap-3">
          <p className="font-bold text-yellow-300 flex items-center gap-2"><FaArrowUp /> Transfer Tokens</p>
          <input
            type="text"
            value={transferRecipient}
            onChange={(e) => setTransferRecipient(e.target.value)}
            placeholder="Recipient"
            className="p-2 rounded-lg bg-gray-700/50 border border-gray-600 text-white"
          />
          <input
            type="number"
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
            placeholder="Amount"
            className="p-2 rounded-lg bg-gray-700/50 border border-gray-600 text-white"
          />
          <button
            onClick={handleTransfer}
            className="mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition hover:scale-105"
          >
            Transfer
          </button>
        </div>

        {/* Convert */}
        <div className="flex-1 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-lg flex flex-col gap-3">
          <p className="font-bold text-yellow-300 flex items-center gap-2"><FaStar /> Convert to Cash</p>
          <input
            type="number"
            value={convertAmount}
            onChange={(e) => setConvertAmount(e.target.value)}
            placeholder="Amount"
            className="p-2 rounded-lg bg-gray-700/50 border border-gray-600 text-white"
          />
          <button
            onClick={handleConvert}
            className="mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition hover:scale-105"
          >
            Convert
          </button>
        </div>
      </div>

      {/* ===== DAILY CHALLENGE / MOTIVATIONAL ===== */}
      <div className="w-full max-w-lg mb-8 p-5 rounded-2xl bg-purple-900/40 shadow-lg flex items-center justify-between">
        <p className="font-bold text-lg">🎯 Complete today's challenge to earn 5000 tokens!</p>
        <FaGift className="text-yellow-400 text-2xl" />
      </div>

      {/* ===== RECENT REWARDS ===== */}
      <div className="w-full max-w-lg mb-8 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)]">
        <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4"><FaCoins /> Recent Rewards</h2>
        {recentRewards.map(r => (
          <div key={r.id} className="flex justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10 mt-2">
            <span>{r.desc}</span>
            <span className="font-extrabold text-purple-300">{r.tokens > 0 ? `+${r.tokens}` : r.tokens}</span>
          </div>
        ))}
      </div>

      {/* ===== TRANSACTION HISTORY WITH FILTER ===== */}
      <div className="w-full max-w-4xl mb-10 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] flex flex-col">
        <h2 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4"><FaCoins /> Transaction History</h2>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-3">
          {["All","Reward","Withdrawal","Transfer"].map(type => (
            <button
              key={type}
              className={`px-3 py-1 rounded ${filterType === type ? "bg-purple-600" : "bg-gray-700/50"}`}
              onClick={() => setFilterType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <table className="w-full text-sm">
          <thead className="text-white/60 border-b border-gray-700">
            <tr>
              <th className="text-left py-2">Type</th>
              <th className="text-left py-2">Tokens</th>
              <th className="text-left py-2">Date</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map(tx => (
              <tr key={tx.id} className="border-b border-gray-800">
                <td className="py-2">{tx.type}</td>
                <td className={`py-2 ${tx.tokens > 0 ? "text-green-400" : "text-red-400"}`}>
                  {tx.tokens > 0 ? `+${tx.tokens}` : tx.tokens}
                </td>
                <td className="py-2">{tx.date}</td>
                <td className={`py-2 ${tx.status === "pending" ? "text-yellow-400" : tx.status === "completed" ? "text-green-400" : "text-red-400"}`}>
                  {tx.status}
                </td>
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