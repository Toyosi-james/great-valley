import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCoins, FaArrowLeft } from "react-icons/fa";

export default function GameWithdraw() {

  const navigate = useNavigate();

  // ================= STATE =================
  const [tokens] = useState(2450);
  const [amount, setAmount] = useState("");
  const [convertedValue, setConvertedValue] = useState(null);

  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const [showPinModal, setShowPinModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const TOKEN_RATE = 0.5;

  // ================= AUTO FOCUS PIN =================
  useEffect(() => {
    if (showPinModal) {
      inputRefs.current[0]?.focus();
    }
  }, [showPinModal]);

  // ================= CONVERT =================
  const handleConvert = () => {

    if (!amount) return;

    if (Number(amount) > tokens) {
      alert("You cannot withdraw more than your token balance");
      return;
    }

    const value = Number(amount) * TOKEN_RATE;

    setConvertedValue(value);
  };

  // ================= WITHDRAW =================
  const handleWithdraw = () => {

    if (!convertedValue) return;

    setShowPinModal(true);
  };

  // ================= PIN INPUT =================
  const handlePinChange = (value, index) => {

    if (!/^[0-9]?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {

    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

  };

  // ================= CONFIRM =================
  const handleConfirm = async () => {

    const finalPin = pin.join("");

    if (finalPin.length !== 4) return;

    try {

      setLoading(true);
      setError("");

      const res = await fetch("/api/game/withdraw", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          amount: Number(amount),
          pin: finalPin
        })

      });

      const data = await res.json();

      if (!res.ok) {

        setError(data.message || "Incorrect withdrawal PIN");
        setLoading(false);
        return;

      }

      setShowPinModal(false);
      setSuccess(true);

    } catch (err) {

      setError("Network error. Please try again.");
      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen w-full bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex items-center justify-center px-4 py-6 sm:p-6">

      <div className="w-full max-w-xl">

        {/* BACK */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center gap-2 text-purple-400 hover:text-purple-300"
        >
          <FaArrowLeft /> Back
        </button>

        {/* MAIN BOX */}
        <div className="rounded-3xl bg-gray-800/80 backdrop-blur-xl border border-purple-500/30 p-6 sm:p-8 md:p-10 space-y-8">

          {/* HEADER */}
          <h1 className="text-3xl font-extrabold text-blue-400">
            Withdraw Tokens
          </h1>

          {/* TOKEN BALANCE */}
          <div className="bg-gray-700/50 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div className="flex gap-2 items-center text-purple-400">
              <FaCoins />
              <span className="text-sm">
                Game Token Balance
              </span>
            </div>

            <p className="text-4xl font-extrabold">
              {tokens.toLocaleString()}
            </p>

          </div>

          {/* AMOUNT INPUT */}
          <div className="space-y-3">

            <label className="text-sm text-white/70">
              Enter amount to withdraw
            </label>

            <div className="flex flex-col sm:flex-row gap-3">

              <input
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setConvertedValue(null);
                }}
                placeholder="Enter amount"
                className="flex-1 p-4 rounded-xl bg-gray-700/50 border border-gray-600 text-white outline-none focus:border-purple-500"
              />

              <button
                onClick={handleConvert}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition"
              >
                Convert
              </button>

            </div>

          </div>

          {/* CONVERTED VALUE */}
          {convertedValue !== null && (

            <div className="bg-gray-700/40 border border-purple-500/20 rounded-xl p-4 text-center animate-fadeIn">

              <p className="text-sm text-gray-400 mb-1">
                Converted Amount
              </p>

              <p className="text-3xl font-extrabold text-green-400">
                ₦{convertedValue.toLocaleString()}
              </p>

            </div>

          )}

          {/* WITHDRAW BUTTON */}
          {convertedValue !== null && (

            <button
              onClick={handleWithdraw}
              className="w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-700 font-bold text-lg transition"
            >
              Withdraw
            </button>

          )}

        </div>

      </div>

      {/* PIN MODAL */}
      {showPinModal && (

        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">

          <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-8 text-center w-full max-w-[320px]">

            <h2 className="text-xl font-bold mb-4">
              Enter Withdrawal PIN
            </h2>

            {/* PIN BOXES */}
            <div className="flex justify-center gap-3 mb-4">

              {pin.map((digit, index) => (

                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="password"
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handlePinChange(e.target.value, index)
                  }
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-10 h-10 sm:w-12 sm:h-12 text-center text-xl rounded-lg bg-gray-800 border border-gray-600 focus:border-purple-500 outline-none"
                />

              ))}

            </div>

            {/* ERROR */}
            {error && (
              <p className="text-red-400 text-sm mb-3">
                {error}
              </p>
            )}

            <button
              onClick={handleConfirm}
              disabled={pin.join("").length !== 4 || loading}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold"
            >
              {loading ? "Processing..." : "Confirm"}
            </button>

          </div>

        </div>

      )}

      {/* SUCCESS MODAL */}
      {success && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-4">

          <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-10 text-center w-full max-w-md">

            <h2 className="text-2xl font-extrabold text-green-400 mb-2">
              Transfer Successful ✨
            </h2>

            <p className="text-gray-300 mb-6">
              Your withdrawal has been sent to your main balance.
            </p>

            <button
              onClick={() => navigate("/game")}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold"
            >
              Continue
            </button>

          </div>

        </div>

      )}

    </div>

  );
}