import { useEffect, useState } from "react";
import { FaArrowLeft, FaCheckCircle, FaMoneyBillWave } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Notifications() {

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);

  // Fetch notifications from backend
  useEffect(() => {

    // Example API call (replace with real backend)
    const fetchNotifications = async () => {

      const data = [
        {
          id: "TXN4839201",
          type: "Withdrawal",
          amount: "₦5,000",
          timestamp: "2026-03-07 10:22 AM",
          message: "Withdrawal successful",
          read: false
        },
        {
          id: "TXN4839202",
          type: "Referral Bonus",
          amount: "₦2,500",
          timestamp: "2026-03-06 09:10 PM",
          message: "You received a referral bonus",
          read: false
        },
        {
          id: "TXN4839203",
          type: "Deposit",
          amount: "₦10,000",
          timestamp: "2026-03-05 04:41 PM",
          message: "Deposit completed",
          read: true
        }
      ];

      setNotifications(data);

    };

    fetchNotifications();

  }, []);

  // Mark notification as read
  const markAsRead = (id) => {

    setNotifications((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, read: true } : note
      )
    );

    // backend request
    // await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });

  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">

      <div className="max-w-full">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">

          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 transition"
          >
            <FaArrowLeft />
          </button>

          <h1 className="text-2xl font-bold text-blue-400">
            Notifications
          </h1>

        </div>

        {/* Notification Feed */}
        <div className="flex flex-col gap-4">

          {notifications.length === 0 ? (

            <div className="text-center text-gray-400 py-16">
              No notifications yet
            </div>

          ) : (

            notifications.map((note) => (

              <div
                key={note.id}
                onClick={() => markAsRead(note.id)}
                className={`p-5 rounded-xl border transition cursor-pointer
                ${note.read
                  ? "bg-gray-900 border-gray-800"
                  : "bg-gray-900 border-blue-500/40"
                }`}
              >

                <div className="flex items-start justify-between">

                  {/* Left content */}
                  <div className="flex gap-4">

                    <div className="mt-1 text-green-400">
                      <FaMoneyBillWave />
                    </div>

                    <div>

                      <p className="font-semibold text-white">
                        {note.message}
                      </p>

                      <p className="text-sm text-gray-400 mt-1">
                        Transaction ID: {note.id}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {note.timestamp}
                      </p>

                    </div>

                  </div>

                  {/* Right content */}
                  <div className="text-right">

                    <p className="font-semibold text-white">
                      {note.amount}
                    </p>

                    {!note.read && (
                      <span className="text-xs text-blue-400">
                        New
                      </span>
                    )}

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}