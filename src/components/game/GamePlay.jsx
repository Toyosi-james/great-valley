import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaArrowLeft, FaHistory, FaMoneyBillWave, FaUsers, FaGamepad, FaExchangeAlt } from "react-icons/fa";

export default function PlayLevel() {
  const navigate = useNavigate();
  const { level } = useParams();
  const levelNumber = Number(level);

  // ================= CONFIG =================
  const LEVEL_TARGET = levelNumber * 25000;
  const LEVEL_TIME = 15 * 60;
  const REWARD = levelNumber * 25000;

  // ================= STATE =================
  const [tokens, setTokens] = useState(0);
  const [timeLeft, setTimeLeft] = useState(LEVEL_TIME);
  const [status, setStatus] = useState("playing");
  const [effects, setEffects] = useState([]);
  const [ripples, setRipples] = useState([]);
  const [ambient, setAmbient] = useState([]);

  // ✅ NEW — leaderboard state (safe)
  const [leaderboard, setLeaderboard] = useState([]);
  // ⭐ ADDED — MOCK PREVIEW DATA (for backend dev visibility)
const MOCK_LEADERBOARD = [
  { id: 1, name: "CryptoKing", score: 250000 },
  { id: 2, name: "TapMaster", score: 210000 },
  { id: 3, name: "StarHunter", score: 198500 },
  { id: 4, name: "MoonBoy", score: 175200 },
  { id: 5, name: "DiamondHands", score: 160000 },
  { id: 6, name: "TokenWizard", score: 149800 },
  { id: 7, name: "GalaxyTapper", score: 132400 },
  { id: 8, name: "NebulaPro", score: 120000 },
  { id: 9, name: "SpeedClicker", score: 110500 },
  { id: 10, name: "FinalBoss", score: 100000 },
];
  const [loadingBoard, setLoadingBoard] = useState(true);

  const lastTapRef = useRef(0);
  const circleRef = useRef(null);

  // ================= TIMER =================
  useEffect(() => {
    if (status !== "playing") return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setStatus("failed");
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status]);

  // ================= SUCCESS CHECK =================
  useEffect(() => {
    if (tokens >= LEVEL_TARGET && status === "playing") {
      setStatus("success");
    }
  }, [tokens, status, LEVEL_TARGET, levelNumber]);

  // ⭐ ADDED — SEND SCORE WHEN PLAYER WINS
useEffect(() => {
  if (status === "success") {
    postScore(tokens);
  }
}, [status]);

  // ================= LEADERBOARD FETCH =================

//  ADDED — with safe fallback for backend
useEffect(() => {
  const fetchLeaderboard = async () => {
    try {
      setLoadingBoard(true);

      const res = await fetch(`/api/leaderboard?level=${levelNumber}`);

      if (!res.ok) throw new Error("Backend not ready");

      const data = await res.json();

      // ⭐ ADDED — fallback if backend empty
      setLeaderboard(data?.length ? data : MOCK_LEADERBOARD);
    } catch (err) {
      console.warn("Using mock leaderboard until backend is ready");

      // ⭐ ADDED — show mock data
      setLeaderboard(MOCK_LEADERBOARD);
    } finally {
      setLoadingBoard(false);
    }
  };

  fetchLeaderboard();
}, [levelNumber]);

// ⭐ ADDED — POST SCORE TO BACKEND
const postScore = async (finalScore) => {
  try {
    await fetch("/api/leaderboard", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "CurrentPlayer", // 🔥 backend will replace later
        score: finalScore,
        level: levelNumber, // ⭐ VERY IMPORTANT
      }),
    });
  } catch (err) {
    console.error("Failed to post score:", err);
  }
};
  // ================= TAP =================
  const handleTap = (e) => {
    if (status !== "playing") return;

    const now = Date.now();
    const isDouble = now - lastTapRef.current < 250;
    lastTapRef.current = now;

    const inc = isDouble ? 2 : 1;
    setTokens((prev) => prev + inc);

    const rect = circleRef.current.getBoundingClientRect();
    const colors = [
      "text-yellow-300",
      "text-purple-300",
      "text-blue-300",
      "text-pink-300",
      "text-cyan-300",
    ];

    const effect = {
      id: Date.now(),
      x: rect.width / 2 + (Math.random() * 140 - 70),
      y: rect.height / 2 + (Math.random() * 140 - 70),
      value: inc,
      color: colors[Math.floor(Math.random() * colors.length)],
      driftX: Math.random() * 100 - 50,
    };

    setEffects((prev) => [...prev, effect]);

    const ripple = {
      id: Date.now(),
      x: e.nativeEvent.offsetX,
      y: e.nativeEvent.offsetY,
    };
    setRipples((prev) => [...prev, ripple]);
  };

  // ================= CLEAN EFFECTS =================
  useEffect(() => {
    const cleaner = setInterval(() => {
      setEffects((prev) => prev.filter((e) => Date.now() - e.id < 900));
      setRipples((prev) => prev.filter((r) => Date.now() - r.id < 400));
      setAmbient((prev) => prev.filter((a) => Date.now() - a.id < 6000));
    }, 120);
    return () => clearInterval(cleaner);
  }, []);

  // ================= AMBIENT FLOATING PARTICLES =================
  useEffect(() => {
    const interval = setInterval(() => {
      const spark = {
        id: Date.now(),
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 20,
        size: 2 + Math.random() * 4,
        driftX: (Math.random() - 0.5) * 50,
        color: ["#facc15", "#22d3ee", "#a855f7", "#f472b6"][Math.floor(Math.random() * 4)],
      };
      setAmbient((prev) => [...prev, spark]);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  // ================= RESET =================
  const resetLevel = () => {
    setTokens(0);
    setTimeLeft(LEVEL_TIME);
    setStatus("playing");
    setEffects([]);
    setRipples([]);
    setAmbient([]);
  };

  // ================= PROGRESS =================
  const progress = Math.min(tokens / LEVEL_TARGET, 1);
  const circumference = 2 * Math.PI * 140;
  const offset = circumference * (1 - progress);

  const cryptoDisplay = (tokens / LEVEL_TARGET).toFixed(4);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white overflow-hidden">

      {/* ===== FLEX WRAPPER (safe) ===== */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 px-4">

        {/* ===== GAME AREA (UNCHANGED DESIGN) ===== */}
        <div className="flex flex-col items-center w-full max-w-xl">

          {/* ===== LEVEL HEADER + PROGRESS % ===== */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 z-20">
            <div className="bg-white/10 backdrop-blur-xl px-4 py-2 rounded-xl font-bold text-purple-300 shadow-lg animate-pulse">
              Level {levelNumber}
            </div>
            <div className="text-white/70 text-sm font-medium">
              {Math.round(progress * 100)}% Complete
            </div>
          </div>

          {/* ===== AMBIENT GLOWS ===== */}
          <div className="absolute top-20 left-10 w-52 h-52 bg-purple-600/20 blur-3xl rounded-full animate-pulse pointer-events-none" />
          <div className="absolute bottom-20 right-10 w-56 h-56 bg-blue-600/20 blur-3xl rounded-full animate-pulse pointer-events-none" />

          {ambient.map((a) => (
            <span
              key={a.id}
              className="absolute rounded-full"
              style={{
                width: a.size,
                height: a.size,
                backgroundColor: a.color,
                left: a.x,
                top: a.y,
                transform: `translateY(-${((Date.now() - a.id) / 6000) * window.innerHeight}px) translateX(${a.driftX}px)`,
                opacity: 0.6,
                pointerEvents: "none",
              }}
            />
          ))}

          <button
            onClick={() => navigate("/game")}
            className="flex items-center gap-2 bg-gray-700/80 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold text-sm transition hover:scale-105 absolute top-7 left-8"
          >
            <FaArrowLeft /> Back
          </button>

          {/* ================= BIG CIRCLE ================= */}
          <div
            ref={circleRef}
            className="relative flex items-center justify-center md:mt-28 md:pt-0 pt-36"
          >
            <svg width="340" height="340" className="-rotate-90">
              <circle cx="170" cy="170" r="140" stroke="rgba(255,255,255,0.08)" strokeWidth="18" fill="transparent" />
              <circle
                cx="170"
                cy="170"
                r="140"
                stroke="url(#grad)"
                strokeWidth="18"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
              <defs>
                <linearGradient id="grad">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>

            <div className="absolute text-center">
              <p className="text-xs text-white/60 mb-1">TOKENS</p>
              <p className="text-5xl font-extrabold">{cryptoDisplay}</p>
            </div>

            {effects.map((e) => (
              <div
                key={e.id}
                className={`absolute font-extrabold text-2xl animate-float ${e.color}`}
                style={{ left: e.x, top: e.y, transform: `translateX(${e.driftX}px)` }}
              >
                ⭐ +{e.value}
              </div>
            ))}
          </div>

          {/* ================= INFO ================= */}
          <div className="flex items-center justify-center gap-6 mb-15 md:mt-0 mt-5">
            <div className="flex-1 bg-white/5 backdrop-blur-xl px-7 py-1 rounded-xl border border-white/10 shadow-lg">
              <p className="text-xs text-white/60">TARGET</p>
              <p className="text-xl font-extrabold text-purple-300">
                {LEVEL_TARGET.toLocaleString()}
              </p>
            </div>

            <div className="flex flex-col bg-white/5 backdrop-blur-xl px-7 py-1 rounded-xl border border-white/10 shadow-lg">
              <p className="text-xs text-white/60">TIME</p>
              <p className="text-xl font-extrabold text-cyan-300">
                ⏱ {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, "0")}
              </p>
            </div>
          </div>

          {/* ================= TAP STAR ================= */}
          <button
            onClick={handleTap}
            className="mb-24 w-40 h-40 rounded-full bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-300 shadow-[0_0_60px_rgba(255,215,0,0.8)] flex items-center justify-center active:scale-90 transition relative overflow-hidden md:mt-0 mt-5"
          >
            <FaStar className="text-white text-6xl drop-shadow-[0_0_12px_gold]" />
            {ripples.map((r) => (
              <span
                key={r.id}
                className="absolute bg-white/30 rounded-full animate-ripple"
                style={{ left: r.x - 20, top: r.y - 20 }}
              />
            ))}
          </button>
        </div>

       

      {/* ================= LEADERBOARD (UPDATED) ================= */}
<div className="w-full lg:w-[320px] lg:fixed lg:bottom-6 lg:right-6 z-30 xl:w-[320px]">
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.25)] p-4 mt-6 lg:mt-24 lg:h-[calc(110vh-120px)] flex flex-col">
    
    <h3 className="font-extrabold text-lg text-yellow-300 flex items-center gap-2 mb-4">
      <FaUsers /> Leaderboard
    </h3>

    {loadingBoard ? (
      <p className="text-white/60 text-sm">Loading...</p>
    ) : (
      <div className="space-y-2 overflow-y-auto pr-1 flex-1 max-h-[260px] lg:max-h-none">
        {leaderboard.map((player, index) => (
          <div
            key={player.id}
            className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-yellow-400">
                #{index + 1}
              </span>
              <span className="text-sm font-semibold text-white/90">
                {player.name}
              </span>
            </div>

            <span className="text-purple-300 font-extrabold">
              {player.score.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    )}
  </div>
</div>



      </div>

      {/* ================= SUCCESS ================= */}
      {status === "success" && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-4xl font-extrabold text-green-400 mb-4 animate-pulse">
            🎉 Level Complete
          </h2>

          <button
            onClick={() => navigate(`/game/play/${levelNumber + 1}`)}
            className="px-10 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-lg animate-pulse"
          >
            ▶ Play Level {levelNumber + 1}
          </button>
        </div>
      )}

      {/* ================= FAILED ================= */}
      {status === "failed" && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-4xl font-extrabold text-red-400 mb-4 animate-pulse">
            😢 Level Failed
          </h2>

          <div className="flex gap-4">
            <button onClick={resetLevel} className="px-6 py-3 bg-purple-600 rounded-xl font-bold">
              🔁 Start Again
            </button>

            <button
              onClick={() => navigate("/game")}
              className="px-6 py-3 bg-gray-700 rounded-xl font-bold"
            >
              🏠 Go Home
            </button>
          </div>
        </div>
      )}

      {/* FLOAT + RIPPLE ANIMATIONS */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-100px) scale(1.25); opacity: 0; }
        }
        .animate-float {
          animation: float 0.9s ease-out forwards;
        }

        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.4; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}