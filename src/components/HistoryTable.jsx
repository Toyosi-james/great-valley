export default function HistoryTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <p className="text-white/50 text-center py-8">
        No transactions yet.
      </p>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[600px] sm:min-w-full rounded-2xl border border-white/10 bg-gray-900/80 backdrop-blur-md shadow-lg">
        <table className="w-full text-sm text-left text-white/80">
          {/* TABLE HEADER */}
          <thead className="border-b border-white/10 bg-white/5">
            <tr>
              <th className="px-4 sm:px-5 py-3 font-semibold text-white/60">
                Type
              </th>
              <th className="px-4 sm:px-5 py-3 font-semibold text-white/60">
                Source
              </th>
              <th className="px-4 sm:px-5 py-3 font-semibold text-white/60">
                Amount
              </th>
              <th className="px-4 sm:px-5 py-3 font-semibold text-white/60">
                Status
              </th>
              <th className="px-4 sm:px-5 py-3 font-semibold text-white/60">
                Date
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {data.map((item, idx) => {
              const isDeposit = item.type === "deposit";

              return (
                <tr
                  key={idx}
                  className="border-b border-white/5 hover:bg-white/5 transition"
                >
                  {/* TYPE */}
                  <td className="px-4 sm:px-5 py-3 font-medium whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-md font-semibold ${
                        isDeposit
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {isDeposit ? "Deposit" : "Withdrawal"}
                    </span>
                  </td>

                  {/* SOURCE */}
                  <td className="px-4 sm:px-5 py-3 text-white/70 whitespace-nowrap truncate max-w-[150px]">
                    {item.source}
                  </td>

                  {/* AMOUNT */}
                  <td
                    className={`px-4 sm:px-5 py-3 font-semibold whitespace-nowrap ${
                      isDeposit ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isDeposit ? "+" : "-"}₦{item.amount}
                  </td>

                  {/* STATUS */}
                  <td className="px-4 sm:px-5 py-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-md ${
                        item.status === "completed"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : item.status === "pending"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* DATE */}
                  <td className="px-4 sm:px-5 py-3 text-white/60 whitespace-nowrap">
                    {item.date}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}