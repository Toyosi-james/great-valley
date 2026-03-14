import { useState } from "react";

export default function SetPinModal({ close, onSuccess }) {

  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (pin.length !== 4) {
      setError("PIN must be 4 digits");
      return;
    }
    if (pin !== confirmPin) {
      setError("PINs do not match");
      return;
    }

    try {
      setLoading(true);

      await fetch("/api/set-withdrawal-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin })
      });

      onSuccess();

    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-8 w-[360px] shadow-xl">
        <h2 className="text-blue-400 text-xl font-bold mb-6 text-center">
          Set Withdrawal PIN
        </h2>

        <input
          type="password"
          maxLength="4"
          placeholder="Enter 4 digit PIN"
          className="w-full mb-4 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-purple-500"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
        />

        <input
          type="password"
          maxLength="4"
          placeholder="Confirm PIN"
          className="w-full mb-4 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-purple-500"
          value={confirmPin}
          onChange={(e) => setConfirmPin(e.target.value)}
        />

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-semibold transition"
        >
          {loading ? "Setting PIN..." : "Confirm PIN"}
        </button>

        <button
          onClick={close}
          className="w-full mt-3 text-gray-400 hover:text-white text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}