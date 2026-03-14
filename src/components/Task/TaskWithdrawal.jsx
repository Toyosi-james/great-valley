import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function WithdrawPage({ referralBalance = 5000 }) {

  const navigate = useNavigate();

  const [balance, setBalance] = useState(referralBalance);
  const [animatedBalance, setAnimatedBalance] = useState(referralBalance);

  const [amount, setAmount] = useState("");

  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const [showPinModal, setShowPinModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ================= BALANCE ANIMATION =================
  useEffect(() => {

    const duration = 600;
    const diff = animatedBalance - balance;

    if (diff === 0) return;

    const step = diff / (duration / 16);

    const counter = setInterval(() => {

      setAnimatedBalance(prev => {

        const next = prev - step;

        if ((step > 0 && next <= balance) || (step < 0 && next >= balance)) {
          clearInterval(counter);
          return balance;
        }

        return next;

      });

    }, 16);

    return () => clearInterval(counter);

  }, [balance]);

  // ================= PIN INPUT =================
  const handlePinChange = (value, index) => {

    if (!/^[0-9]?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;

    setPin(newPin);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }

  };

  const handleKeyDown = (e, index) => {

    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }

  };

  // ================= WITHDRAW =================
  const handleWithdraw = () => {

    if (!amount || Number(amount) <= 0) {
      setMessage("Enter a valid amount");
      return;
    }

    if (Number(amount) > balance) {
      setMessage("Amount exceeds referral balance");
      return;
    }

    setMessage("");
    setShowPinModal(true);

  };

  // ================= CONFIRM =================
  const confirmWithdraw = async () => {

    const finalPin = pin.join("");

    if (finalPin.length !== 4) return;

    try {

      setLoading(true);
      setMessage("");

      const res = await fetch("/api/referral/withdraw", {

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

        setMessage(data.message || "Incorrect withdrawal PIN");
        setLoading(false);
        return;

      }

      // update balance
      setBalance(prev => prev - Number(amount));

      setShowPinModal(false);
      setSuccess(true);

      setAmount("");
      setPin(["","","",""]);

    } catch {

      setMessage("Network error. Try again.");

    }

    setLoading(false);

  };

  return (

    <div className="min-h-screen p-4 bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex items-center justify-center">

      <div className="w-full max-w-md bg-gray-800/80 backdrop-blur-md rounded-2xl border border-blue-500/20 p-5 space-y-6">

        <h1 className="text-2xl font-bold text-blue-400">
          Withdraw Referral Balance
        </h1>

        {/* Balance */}
        <div className="bg-gray-700/50 rounded-xl p-4 text-center">

          <p className="text-white/70 text-sm">
            Current Balance
          </p>

          <p className="text-3xl font-extrabold">
            ₦{Math.floor(animatedBalance).toLocaleString()}
          </p>

        </div>

        {/* Amount */}
        <div className="space-y-2">

          <label className="text-sm text-gray-300">
            Enter referral amount
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e)=>setAmount(e.target.value)}
            placeholder="₦0"
            className="w-full px-4 py-3 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-purple-500 outline-none"
          />

        </div>

        {/* Withdraw */}
        {amount && (

          <button
            onClick={handleWithdraw}
            className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-bold"
          >
            Withdraw
          </button>

        )}

        {message && (
          <p className="text-center text-sm text-red-400">
            {message}
          </p>
        )}

        <button
          onClick={() => navigate(-1)}
          className="w-full text-purple-400 text-sm"
        >
          ← Back
        </button>

      </div>

      {/* PIN MODAL */}
      {showPinModal && (

        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">

          <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-8 text-center w-[320px]">

            <h2 className="text-xl font-bold mb-4">
              Enter Withdrawal PIN
            </h2>

            <div className="flex justify-center gap-3 mb-4">

              {pin.map((digit,index)=>(
                <input
                  key={index}
                  ref={(el)=>inputRefs.current[index]=el}
                  type="password"
                  maxLength={1}
                  value={digit}
                  onChange={(e)=>handlePinChange(e.target.value,index)}
                  onKeyDown={(e)=>handleKeyDown(e,index)}
                  className="w-12 h-12 text-center text-xl rounded-lg bg-gray-800 border border-gray-600 focus:border-purple-500 outline-none"
                />
              ))}

            </div>

            {message && (
              <p className="text-red-400 text-sm mb-3">
                {message}
              </p>
            )}

            <button
              onClick={confirmWithdraw}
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

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-10 text-center">

            <h2 className="text-2xl font-extrabold text-green-400 mb-2">
              Transfer Successful ✨
            </h2>

            <p className="text-gray-300 mb-6">
              Withdrawal sent to main balance.
            </p>

            <button
              onClick={()=>setSuccess(false)}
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