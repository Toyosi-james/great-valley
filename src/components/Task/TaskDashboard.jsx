import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TaskDashboard() {
  const navigate = useNavigate();

  const [showAllLevels, setShowAllLevels] = useState(false);
  const [activeTab, setActiveTab] = useState("active");

  const [animatedBalance, setAnimatedBalance] = useState(0);
  const [animatedReferrals, setAnimatedReferrals] = useState(0);
  const [animatedRewards, setAnimatedRewards] = useState(0);

  const [userData] = useState({
    referralBalance: 5000,
    totalReferrals: 12,
    potentialRewards: 8500,
    streakDays: 5,
    taskProgress: {
      completedLevels: [],
      activeLevel: 1,
    },
    levelHistory: [
      { level: 1, status: "Active", date: "2026-02-10" },
      { level: 2, status: "Locked", date: "-" },
    ],
  });

  useEffect(() => {
    const duration = 800;
    const animate = (setter, target) => {
      let start = 0;
      const step = target / (duration / 16);

      const counter = setInterval(() => {
        start += step;

        if (start >= target) {
          setter(target);
          clearInterval(counter);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    animate(setAnimatedBalance, userData.referralBalance);
    animate(setAnimatedReferrals, userData.totalReferrals);
    animate(setAnimatedRewards, userData.potentialRewards);
  }, [userData]);

  const taskLevels = [
    { level: 1, required: 10, reward: 500 },
    { level: 2, required: 20, reward: 1000 },
    { level: 3, required: 30, reward: 1500 },
    { level: 4, required: 50, reward: 2500 },
    { level: 5, required: 75, reward: 4000 },
    { level: 6, required: 100, reward: 6000 },
    { level: 7, required: 150, reward: 10000 },
  ];

  const getButtonState = (level) => {
    if (userData.taskProgress.activeLevel === level) return "start";
    return level < userData.taskProgress.activeLevel ? "completed" : "locked";
  };

  const visibleLevels = showAllLevels
    ? taskLevels.slice(4)
    : taskLevels.slice(0, 4);

  const filteredHistory = userData.levelHistory.filter((item) =>
    activeTab === "active"
      ? item.status === "Active"
      : item.status === "Completed"
  );

  return (
    <div className="p-6 md:p-8 flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-black min-h-screen text-white">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-blue-400 tracking-tight">
          My Referrals
        </h1>
      </div>

      {/* REFERRAL BALANCE */}
      <div className="mb-10">
        <div className="relative flex justify-between items-center bg-gray-800/80 backdrop-blur-md border border-blue-500/20 p-6 rounded-2xl w-full sm:max-w-md shadow-lg shadow-blue-500/10 hover:shadow-xl transition hover:scale-105 cursor-default">
          <div>
            <p className="text-purple-400 text-sm">Referral Balance</p>
            <p className="text-4xl font-extrabold mt-1">
              ₦{animatedBalance.toLocaleString()}
            </p>
          </div>

          <button
            onClick={() => navigate("/referral/withdrawal")}
            className="mt-4 w-36 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition hover:scale-105 active:scale-95"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* MINI STATS */}
      <div className="flex flex-wrap gap-4 mb-12">
        <div className="bg-gray-800/80 border border-gray-700 p-4 rounded-xl w-[200px] hover:-translate-y-1 transition duration-300 hover:shadow-md">
          <p className="text-purple-400 text-sm">Total Referrals</p>
          <p className="text-xl font-bold">{animatedReferrals}</p>
        </div>

        <div className="bg-gray-800/80 border border-gray-700 p-4 rounded-xl w-[200px] hover:-translate-y-1 transition duration-300 hover:shadow-md">
          <p className="text-purple-400 text-sm">Potential Rewards</p>
          <p className="text-xl font-bold">
            ₦{animatedRewards.toLocaleString()}
          </p>
        </div>
      </div>

      {/* LEVELS */}
      <h2 className="text-xl font-semibold mb-6 text-blue-400">
        Referral Levels
      </h2>

      <div className="space-y-5 mb-8">
        {visibleLevels.map(({ level, required, reward }) => {
          const buttonState = getButtonState(level);
          const progress = Math.min(
            (userData.totalReferrals / required) * 100,
            100
          );

          return (
            <div
              key={level}
              className="group bg-gray-800/90 border border-gray-700 p-5 rounded-2xl hover:border-blue-500/40 transition shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.01]"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="flex-1">
                  <p className="font-bold text-lg">Level {level}</p>

                  {/* PROGRESS BAR */}
                  <div className="w-[150px] h-2 bg-gray-700 rounded-full mt-3 overflow-hidden">
                    <div
                      className="bg-linear-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="text-sm mt-2 text-white/70">
                    {userData.totalReferrals}/{required} referrals • Earn ₦
                    {reward.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() =>
                    buttonState === "start" &&
                    navigate(`/task/level/${level}`)
                  }
                  disabled={buttonState !== "start"}
                  className={`px-5 py-2 rounded-lg font-semibold text-white transition
                    ${
                      buttonState === "start"
                        ? "bg-blue-500 hover:bg-blue-600 hover:scale-105"
                        : buttonState === "locked"
                        ? "bg-gray-700 cursor-not-allowed"
                        : "bg-green-600 cursor-default"
                    }`}
                >
                  {buttonState === "start"
                    ? "Start Level"
                    : buttonState === "locked"
                    ? "Locked"
                    : "Completed"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* SHOW MORE */}
      {taskLevels.length > 4 && (
        <div className="flex justify-center mb-2">
          <button
            onClick={() => setShowAllLevels(!showAllLevels)}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition hover:scale-105 active:scale-95"
          >
            {showAllLevels
              ? "← Back to Previous Levels"
              : "Show More Levels"}
          </button>
        </div>
      )}

      {/* LEVEL HISTORY */}
      <h2 className="text-xl font-semibold mb-4 text-blue-400">Level History</h2>

      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setActiveTab("active")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            activeTab === "active"
              ? "bg-blue-600 text-white"
              : "bg-gray-700 text-gray-300"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
            activeTab === "completed"
              ? "bg-blue-600 text-white"
              : "bg-gray-700 text-gray-300"
          }`}
        >
          Completed
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-gray-800/90 border border-gray-700 p-4">
        <table className="w-full text-left text-sm text-white/80">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="px-4 py-3">Level</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredHistory.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-4 py-6 text-center text-gray-400">
                  No records found
                </td>
              </tr>
            ) : (
              filteredHistory.map((lvl, idx) => (
                <tr
                  key={idx}
                  className="border-t border-gray-700 hover:bg-gray-700/40 cursor-default transition"
                >
                  <td className="px-4 py-3">{lvl.level}</td>
                  <td className="px-4 py-3">{lvl.status}</td>
                  <td className="px-4 py-3">{lvl.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}