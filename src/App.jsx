import { Routes, Route, Navigate } from "react-router-dom";
import TaskDashboardLayout from "./components/Task/TaskDashboardLayout";
import TaskDashboard from "./components/Task/TaskDashboard";
import TaskHistory from "./components/Task/TaskHistory";
import TaskWithdrawal from "./components/Task/TaskWithdrawal";
import TaskLevel from "./pages/TaskLevel";
import DashboardLayout from "./pages/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Withdrawal from "./pages/withdrawal";
import Transactions from "./pages/Transaction";
import ProfileSettings from "./pages/ProfileSettings";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TransactionDetails from "./components/Task/TaskTransaction";
import GameHome from "./components/game/GameHome";
import GamePlay from "./components/game/GamePlay";
import GameWithdraw from "./components/game/GameWithdraw";
import GameWallet from "./components/game/GameWallet";
import Notification from "./pages/Notification";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword"

export default function App() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Standalone Task Level */}
      <Route path="/task/level/:levelNumber" element={<TaskLevel />} />

      <Route path="/notifications" element={<Notification />} />
      <Route path="/profile" element={<Profile />} />
      <Route path = "/forgot-password" element= {<ForgotPassword/>} />
            <Route path = "/reset-password" element= {<ResetPassword/>} />


      {/* Referral Dashboard */}
      <Route path="/referral/*" element={<TaskDashboardLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<TaskDashboard />} />
        <Route path="referral-history" element={<TaskHistory />} />
        <Route path="withdrawal" element={<TaskWithdrawal />} />
        <Route path="transaction" element={<TransactionDetails />} />
      </Route>
      {/* Game */}
      <Route path="/game" element={<GameHome />} />
      <Route path="/game/play/:level" element={<GamePlay />} />
      <Route path="/game/withdraw" element={<GameWithdraw />} />
      <Route path="/game/wallet" element={<GameWallet />} />

      {/* Main Dashboard */}
      <Route path="/dashboard/*" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="withdrawal" element={<Withdrawal />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="profile-settings" element={<ProfileSettings />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
