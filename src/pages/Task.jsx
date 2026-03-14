// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import {
//   FaGift,
//   FaTrophy,
//   FaCheckCircle,
//   FaFire,
//   FaArrowRight,
// } from "react-icons/fa";

// export default function Tasks() {
//   const navigate = useNavigate();

//   // 🔌 API-ready user state
//   const [userData] = useState({
//     totalReferrals: 12,
//     streak: 3,
//     taskProgress: {
//       completedLevels: [], // backend-controlled
//       activeLevel: 1, // backend-controlled
//     },
//   });

//   const taskLevels = [
//     { level: 1, required: 10, reward: 500, color: "blue" },
//     { level: 2, required: 20, reward: 1000, color: "emerald" },
//     { level: 3, required: 30, reward: 1500, color: "purple" },
//     { level: 4, required: 50, reward: 2500, color: "orange" },
//     { level: 5, required: 75, reward: 4000, color: "pink" },
//     { level: 6, required: 100, reward: 6000, color: "cyan" },
//     { level: 7, required: 150, reward: 10000, color: "red" },
//   ];

//   // ✅ SAFE Tailwind color map (IMPORTANT)
//   const colorStyles = {
//     blue: {
//       bar: "bg-blue-400",
//       button: "bg-blue-500 hover:bg-blue-600",
//     },
//     emerald: {
//       bar: "bg-emerald-400",
//       button: "bg-emerald-500 hover:bg-emerald-600",
//     },
//     purple: {
//       bar: "bg-purple-400",
//       button: "bg-purple-500 hover:bg-purple-600",
//     },
//     orange: {
//       bar: "bg-orange-400",
//       button: "bg-orange-500 hover:bg-orange-600",
//     },
//     pink: {
//       bar: "bg-pink-400",
//       button: "bg-pink-500 hover:bg-pink-600",
//     },
//     cyan: {
//       bar: "bg-cyan-400",
//       button: "bg-cyan-500 hover:bg-cyan-600",
//     },
//     red: {
//       bar: "bg-red-400",
//       button: "bg-red-500 hover:bg-red-600",
//     },
//   };

//   const isCompleted = (level) =>
//     userData.taskProgress.completedLevels.includes(level);

//   // 🎯 Button state logic
//   const getButtonState = (level) => {
//     if (isCompleted(level)) return "completed";
//     if (level === userData.taskProgress.activeLevel) return "start";
//     return "locked";
//   };

//   const nextTask = taskLevels.find(
//     (lvl) => !isCompleted(lvl.level)
//   );

//   return (
//     <div className="p-4 sm:p-6 text-white flex flex-col gap-8">

//       {/* ===== HEADER ===== */}
//       <div>
//         <h1 className="text-2xl sm:text-3xl font-extrabold">
//           Referral Tasks
//         </h1>
//         <p className="text-white/70 mt-1 text-sm sm:text-base">
//           Complete tasks to unlock higher rewards
//         </p>
//       </div>

//       {/* ===== SUMMARY ===== */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <div className="rounded-2xl bg-blue-500/10 border border-blue-400/40 p-4">
//           <p className="text-sm text-white/70">Total Referrals</p>
//           <p className="text-2xl font-bold">{userData.totalReferrals}</p>
//         </div>

//         <div className="rounded-2xl bg-green-500/10 border border-green-400/40 p-4">
//           <p className="text-sm text-white/70">Levels Completed</p>
//           <p className="text-2xl font-bold">
//             {userData.taskProgress.completedLevels.length}
//           </p>
//         </div>

//         <div className="rounded-2xl bg-orange-500/10 border border-orange-400/40 p-4">
//           <p className="text-sm text-white/70">Referral Streak</p>
//           <p className="text-2xl font-bold flex items-center gap-2">
//             <FaFire className="text-orange-400" /> {userData.streak}
//           </p>
//         </div>
//       </div>

//       {/* ===== RECOMMENDED NEXT TASK ===== */}
//       {nextTask && (
//         <div className="rounded-2xl border border-yellow-400/40 bg-yellow-400/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//           <div className="flex flex-col gap-1">
//             <p className="text-sm font-semibold text-yellow-300">
//               🚀 You’re doing great!
//             </p>
//             <p className="text-sm text-white">
//               Just a few more referrals to unlock{" "}
//               <span className="font-bold text-yellow-300">
//                 Level {nextTask.level}
//               </span>
//             </p>
//             <p className="text-xs text-white/70">
//               🎁 Complete this level and earn{" "}
//               <span className="font-semibold text-white">
//                 ₦{nextTask.reward.toLocaleString()}
//               </span>
//             </p>
//           </div>

//           <FaArrowRight className="text-yellow-400 text-xl shrink-0" />
//         </div>
//       )}

//       {/* ===== TASK LIST ===== */}
//       <div className="space-y-4">
//         {taskLevels.map(({ level, required, reward, color }) => {
//           const completed = isCompleted(level);
//           const buttonState = getButtonState(level);
//           const progress = Math.min(
//             Math.round((userData.totalReferrals / required) * 100),
//             100
//           );

//           return (
//             <div
//               key={level}
//               className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl border transition
//                 ${
//                   completed
//                     ? "bg-green-500/10 border-green-400/40"
//                     : buttonState === "start"
//                     ? "bg-slate-800 border-blue-400/40"
//                     : "bg-neutral-900 border-neutral-700 opacity-70"
//                 }
//               `}
//             >
//               {/* LEFT CONTENT */}
//               <div className="flex flex-col gap-2">
//                 <div className="flex items-center gap-2">
//                   <p className="text-lg font-bold">Level {level}</p>
//                   {completed && (
//                     <FaCheckCircle className="text-green-400" />
//                   )}
//                 </div>

//                 <p className="text-sm text-white/80 flex items-center gap-1">
//                   <FaGift /> Refer {required} • ₦{reward.toLocaleString()}{" "}
//                   <FaTrophy />
//                 </p>

//                 {/* PROGRESS */}
//                 {buttonState !== "completed" && (
//                   <>
//                     <div className="w-40 h-1 bg-white/20 rounded-full overflow-hidden">
//                       <div
//                         className={`h-full ${colorStyles[color].bar}`}
//                         style={{ width: `${progress}%` }}
//                       />
//                     </div>
//                     <p className="text-[11px] text-white/60">
//                       {userData.totalReferrals}/{required}
//                     </p>
//                   </>
//                 )}
//               </div>

//               {/* BUTTON */}
//               <button
//                 onClick={() =>
//                   buttonState === "start" &&
//                   navigate(`/task/level/${level}`)
//                 }
//                 disabled={buttonState !== "start"}
//                 className={`w-full sm:w-36 px-4 py-2 rounded-lg text-xs font-semibold uppercase transition
//                   ${
//                     buttonState === "completed"
//                       ? "bg-green-600 text-white cursor-default"
//                       : buttonState === "start"
//                       ? `${colorStyles[color].button} text-white`
//                       : "bg-neutral-700 text-neutral-400 cursor-not-allowed"
//                   }
//                 `}
//               >
//                 {buttonState === "completed"
//                   ? "Completed"
//                   : buttonState === "start"
//                   ? "Start Level"
//                   : "Locked"}
//               </button>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }



