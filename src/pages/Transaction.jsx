import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import HistoryTable from "../components/HistoryTable";

export default function Transactions() {

  const [transactions, setTransactions] = useState([
    { name: "Deposit", source: "Referral", amount: "₦100", date: "2026-02-01" },
    { name: "Deposit", source: "Game", amount: "₦50", date: "2026-02-03" },
    { name: "Withdrawal", source: "Main Balance", amount: "₦30", date: "2026-02-04" },
    { name: "Deposit", source: "Game", amount: "₦200", date: "2026-02-05" },
  ]);

  const [summary, setSummary] = useState({
    totalDeposits: 0,
    totalWithdrawals: 0,
  });

  useEffect(() => {

    const totalDeposits = transactions
      .filter(t => t.name === "Deposit")
      .reduce((acc, t) => acc + parseFloat(t.amount.replace("₦", "")), 0);

    const totalWithdrawals = transactions
      .filter(t => t.name === "Withdrawal")
      .reduce((acc, t) => acc + parseFloat(t.amount.replace("₦", "")), 0);

    setSummary({
      totalDeposits,
      totalWithdrawals
    });

  }, [transactions]);

  return (
    <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-black min-h-screen">

      {/* HEADER */}

      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        Transaction Overview
      </h1>


      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">

        <DashboardCard
          title="Total Deposits"
          value={`₦${summary.totalDeposits}`}
        />

        <DashboardCard
          title="Total Withdrawals"
          value={`₦${summary.totalWithdrawals}`}
        />

      </div>


      {/* TRANSACTION TABLE */}

      <section className="bg-gray-900/60 backdrop-blur-md border border-purple-500/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(168,85,247,0.25)]">

        <h2 className="text-lg font-semibold text-white mb-5">
          Transaction History
        </h2>

        <div className="max-h-[420px] overflow-y-auto">

          <HistoryTable data={transactions} />

        </div>

      </section>

    </div>
  );
}