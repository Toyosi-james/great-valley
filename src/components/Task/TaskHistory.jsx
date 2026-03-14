import { useState, useEffect } from "react";

export default function ReferralHistory() {
  const [referrals, setReferrals] = useState([]);
  const [filteredStatus, setFilteredStatus] = useState("all");
  const [viewMode, setViewMode] = useState("table"); // table or card
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Mock backend fetch
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const backendData = [
        { id: 1, name: "John Doe", email: "john@example.com", status: "Completed", date: "2026-02-10" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Pending", date: "2026-02-11" },
        { id: 3, name: "Ali Baba", email: "ali@example.com", status: "Failed", date: "2026-02-12" },
      ];
      setReferrals(backendData);
      setLoading(false);
    }, 1000);
  }, []);

  // Animated total count
  useEffect(() => {
    let total = referrals.length;
    let start = 0;
    const duration = 500;
    const step = total / (duration / 16);
    const counter = setInterval(() => {
      start += step;
      if (start >= total) {
        setAnimatedTotal(total);
        clearInterval(counter);
      } else {
        setAnimatedTotal(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(counter);
  }, [referrals]);

  // Filtered referrals
  const filteredReferrals = referrals.filter(r => 
    filteredStatus === "all" ? true : r.status.toLowerCase() === filteredStatus.toLowerCase()
  );

  return (
    <div className="p-6 pt-10 flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-black min-h-screen text-white">
      
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-blue-400">Referral History</h1>
        <p className="text-white/70 text-sm">Total Referrals: {animatedTotal}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["all", "pending", "completed", "failed"].map(status => (
          <button
            key={status}
            onClick={() => setFilteredStatus(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filteredStatus === status
                ? "bg-blue-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}

        
       
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center py-20 text-gray-400">
          Loading referral data...
        </div>
      )}

      {/* Table View */}
      {!loading && viewMode === "table" && (
        <div className="overflow-x-auto rounded-2xl bg-gray-800/90 border border-gray-700 p-4">
          <table className="w-full text-left text-sm text-white/80">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-4 py-6 text-center text-gray-400">
                    No referrals found
                  </td>
                </tr>
              ) : (
                filteredReferrals.map(r => (
                  <tr key={r.id} className="border-t border-gray-700 hover:bg-gray-700/40 transition">
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3">{r.email}</td>
                    <td className="px-4 py-3">{r.status}</td>
                    <td className="px-4 py-3">{r.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      
    </div>
  );
}
