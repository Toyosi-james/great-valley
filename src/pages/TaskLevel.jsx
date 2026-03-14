import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TaskLevel() {
  const { levelNumber } = useParams();
  const navigate = useNavigate();
  const level = Number(levelNumber);

  const referralTargets = {
    1: { required: 5, reward: 5000 },
    2: { required: 10, reward: 15000 },
    3: { required: 20, reward: 40000 },
    4: { required: 35, reward: 85000 },
    5: { required: 50, reward: 100000 },
    6: { required: 75, reward: 120000 },
        7: { required: 90, reward: 150000 },



  };

  const currentLevel = referralTargets[level];

  const [referrals, setReferrals] = useState(0);
  const [referralCode, setReferralCode] = useState("");
  const [toast, setToast] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!currentLevel) return;

    const stored =
      Number(localStorage.getItem(`level-${level}-referrals`)) || 0;

    setReferrals(stored);

    if (stored >= currentLevel.required) {
      setUnlocked(true);
    }

    const generatedCode = `LV${level}-${Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase()}`;

    setReferralCode(generatedCode);
  }, [level]);

  if (!currentLevel) return null;

  const progress = Math.min(
    (referrals / currentLevel.required) * 100,
    100
  );

  const copyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white px-10 py-12 animate-fadeIn">

      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-black via-zinc-900 to-black"></div>

      {/* Floating Orbs */}
      <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-float1"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-float2"></div>

      {/* Particle Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_white_1px,_transparent_1px)] bg-[length:30px_30px]"></div>

      <div className="relative z-10">

        {/* TOP BAR */}
        <div className="flex justify-between md:items-center md:flex-row flex-col gap-7 md:gap-0  items-start">

          <h1 className="text-4xl font-bold tracking-wide">
            Level {level}
          </h1>

          <div className="w-64">
            <div className="flex justify-between text-xs text-white/60 mb-2">
              <span>{referrals}/{currentLevel.required}</span>
              <span>{progress.toFixed(0)}%</span>
            </div>

            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-purple-500 to-indigo-600 transition-all duration-700"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-2 gap-16 mt-16">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-semibold">
              Earn ₦{currentLevel.reward.toLocaleString()}
            </h2>

            <p className="mt-6 text-white/60 leading-relaxed">
              Refer {currentLevel.required} active users to unlock this reward.
              This level strengthens your earning position and expands your network influence.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <h4 className="font-semibold">1. Share Your Code</h4>
                <p className="text-white/50 text-sm">
                  Distribute your referral ID across platforms.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">2. Track Signups</h4>
                <p className="text-white/50 text-sm">
                  Monitor how many users join using your code.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">3. Unlock Reward</h4>
                <p className="text-white/50 text-sm">
                  Once target is reached, your reward becomes available.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center items-start">

            <p className="text-white/40 uppercase tracking-widest text-sm">
              Your Referral ID
            </p>

            <h3 className="mt-6 text-5xl font-extrabold tracking-widest relative">
              <span className="absolute inset-0 blur-2xl opacity-40 bg-linear-to-r from-purple-500 to-indigo-500 rounded-full"></span>
              <span className="relative bg-linear-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                {referralCode}
              </span>
            </h3>

            <button
              onClick={copyCode}
              className="mt-10 px-8 py-3 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 hover:scale-105 transition"
            >
              Copy Referral Code
            </button>

            {unlocked && (
              <div className="mt-6 text-green-400 font-semibold animate-pulse">
                🎉 Reward Unlocked!
              </div>
            )}
       {/* <div className="mt-10">
  <button
    onClick={() => navigate("/dashboard/task")}
    className="mt-10 px-8 py-3 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 hover:scale-105 transition"
  >
    Back to Tasks
  </button>
</div> */}

          </div>

        </div>

        {/* MOTIVATION SECTION */}
        <div className="mt-24 max-w-4xl">
          <h3 className="text-2xl font-semibold">
            Scale Strategically. Earn Consistently.
          </h3>

          <p className="mt-2 text-white/50 leading-relaxed">
            This referral ladder is designed to increase your earning ceiling.
            Each level builds momentum. Each referral compounds growth.
            Stay active. Stay visible. Stay consistent.
          </p>
        </div>
         <div className="mt-2">
  <button
    onClick={() => navigate("/referral")}
    className="mt-10 px-8 py-3 rounded-full bg-linear-to-r from-purple-500 to-indigo-600 hover:scale-105 transition"
  >
    Back to Tasks
  </button>
</div>

      </div>
      

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-10 right-10 bg-purple-600 px-6 py-3 rounded-lg shadow-lg animate-fadeIn">
          Referral Code Copied
        </div>
      )}

      {/* Custom Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 1s ease forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-float1 {
            animation: float1 12s infinite ease-in-out alternate;
          }
          .animate-float2 {
            animation: float2 15s infinite ease-in-out alternate;
          }
          @keyframes float1 {
            from { transform: translate(-50px, -30px); }
            to { transform: translate(50px, 40px); }
          }
          @keyframes float2 {
            from { transform: translate(30px, 50px); }
            to { transform: translate(-40px, -20px); }
          }
        `}
      </style>

      

    </div>
  );
}
