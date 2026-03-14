import { useState } from "react";

export default function TransactionDetails() {
  const [search, setSearch] = useState(" ");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const transactions = [
    {
      id: "TXN-10234",
      date: "2026-02-15",
      type: "Referral",
      amount: 500,
      status: "Success",
      method: "Wallet",
    },
    {
      id: "TXN-10235",
      date: "2026-02-16",
      type: "Withdrawal",
      amount: 2000,
      status: "Pending",
      method: "Bank Transfer",
    },
  ];

  
  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.id
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || txn.type === typeFilter;

    const matchesStatus =
      statusFilter === "all" || txn.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // 🔢 SUMMARY CALCULATIONS
  const totalEarned = transactions
    .filter((t) => t.type === "Referral")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalWithdrawn = transactions
    .filter((t) => t.type === "Withdrawal" && t.status === "Success")
    .reduce((acc, t) => acc + t.amount, 0);

  const pendingWithdrawals = transactions
    .filter((t) => t.type === "Withdrawal" && t.status === "Pending")
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="p-6 pt-10 flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-black min-h-screen text-white">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-blue-400">
          Transaction Details
        </h1>
        <p className="text-gray-400 mt-2">
          Track all your referral earnings and withdrawal activity.
        </p>
      </div>

      {/* 🔥 SUMMARY STRIP */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div className="bg-gray-800/70 backdrop-blur-md border border-gray-700 p-4 rounded-xl w-[200px]">
          <p className="text-white/60 text-sm">Total Earned</p>
          <p className="text-xl font-bold">₦{totalEarned.toLocaleString()}</p>
        </div>

        <div className="bg-gray-800/70 backdrop-blur-md border border-gray-700 p-4 rounded-xl w-[200px]">
          <p className="text-white/60 text-sm">Total Withdrawn</p>
          <p className="text-xl font-bold">
            ₦{totalWithdrawn.toLocaleString()}
          </p>
        </div>

        <div className="bg-gray-800/70 backdrop-blur-md border border-gray-700 p-4 rounded-xl w-[220px]">
          <p className="text-white/60 text-sm">Pending Withdrawals</p>
          <p className="text-xl font-bold">
            ₦{pendingWithdrawals.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 🔍 PREMIUM FILTERS */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by reference..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500"
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2 text-sm"
        >
          <option value="all">All Types</option>
          <option value="Referral">Referral</option>
          <option value="Withdrawal">Withdrawal</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2 text-sm"
        >
          <option value="all">All Status</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {/* 📊 TRANSACTION TABLE */}
      <div className="overflow-x-auto rounded-2xl bg-gray-800/80 backdrop-blur-md border border-gray-700 p-4">
        <table className="w-full text-left text-sm text-white/80">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-4 py-10 text-center text-gray-400"
                >
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-t border-gray-700 hover:bg-gray-700/40 transition"
                >
                  <td className="px-4 py-3">{txn.date}</td>
                  <td className="px-4 py-3 font-mono">{txn.id}</td>
                  <td className="px-4 py-3">{txn.type}</td>
                  <td className="px-4 py-3">
                    ₦{txn.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">{txn.method}</td>
                  <td
                    className={`px-4 py-3 font-semibold ${
                      txn.status === "Success"
                        ? "text-green-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {txn.status}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
