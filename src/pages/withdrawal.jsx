import { useState } from "react";

export default function WithdrawalPage() {

  const [balance] = useState(250000);

  const [formData, setFormData] = useState({
    bankName: "",
    accountNumber: "",
    accountName: "",
    amount: "",
  });

  const [pin, setPin] = useState(["", "", "", ""]);

  const [loading, setLoading] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };



  const handleWithdraw = (e) => {
    e.preventDefault();

    setError("");

    if (Number(formData.amount) > balance) {
      setError("Insufficient balance");
      return;
    }

    setShowPinModal(true);
  };



  const handlePinChange = (value, index) => {

    if (value.length > 1) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 3) {
      document.getElementById(`pin-${index + 1}`).focus();
    }
  };



  const confirmWithdrawal = async () => {

    const fullPin = pin.join("");

    if (fullPin.length !== 4) {
      setError("Enter your 4 digit PIN");
      return;
    }

    try {

      setLoading(true);
      setError("");

      const payload = {
        ...formData,
        pin: fullPin,
      };

      console.log(payload);

      // BACKEND READY
      /*
      const response = await fetch("/api/withdraw", {
        method: "POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if(!response.ok){
        throw new Error(data.message);
      }
      */

      setShowPinModal(false);
      setSuccess(true);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  };



  return (
    <div className="flex items-center justify-center min-h-[80vh] mt-10">

      {/* MAIN BOX */}

      <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-md border border-purple-500/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(168,85,247,0.25)]">

        {/* HEADER */}

        <h2 className="text-3xl font-extrabold text-blue-400 text-center mb-5">
          Withdraw Funds
        </h2>



        {/* BALANCE BOX */}

        <div className="bg-black/40 border border-purple-500/20 rounded-xl p-4 mb-6 text-center">

          <p className="text-white/60 text-sm">
            Main Balance
          </p>

          <p className="text-2xl font-bold text-white mt-1">
            ₦{balance.toLocaleString()}
          </p>

        </div>



        {error && (
          <p className="text-red-400 text-sm text-center mb-3">
            {error}
          </p>
        )}



        <form onSubmit={handleWithdraw} className="space-y-4">


          {/* BANK */}

          <div>

            <label className="text-white/70 text-sm">
              Bank Name
            </label>

            <input
              type="text"
              name="bankName"
              value={formData.bankName}
              onChange={handleChange}
              required
              placeholder="Enter bank name"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 text-white outline-none focus:border-purple-500"
            />

          </div>



          {/* ACCOUNT NUMBER */}

          <div>

            <label className="text-white/70 text-sm">
              Account Number
            </label>

            <input
              type="number"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              required
              placeholder="Enter account number"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 text-white outline-none focus:border-purple-500"
            />

          </div>



          {/* ACCOUNT NAME */}

          <div>

            <label className="text-white/70 text-sm">
              Account Name
            </label>

            <input
              type="text"
              name="accountName"
              value={formData.accountName}
              onChange={handleChange}
              required
              placeholder="Account holder name"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 text-white outline-none focus:border-purple-500"
            />

          </div>



          {/* AMOUNT */}

          <div>

            <label className="text-white/70 text-sm">
              Amount
            </label>

            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              placeholder="Enter withdrawal amount"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/20 text-white outline-none focus:border-purple-500"
            />

          </div>



          {/* WITHDRAW BUTTON */}

          <button
            type="submit"
            className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
          >

            Proceed Withdrawal

          </button>

        </form>

      </div>



      {/* PIN MODAL */}

      {showPinModal && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-6 w-[320px] text-center shadow-[0_0_40px_rgba(168,85,247,0.25)]">

            <h3 className="text-white text-lg mb-4">
              Enter Transaction PIN
            </h3>



            <div className="flex justify-center gap-3 mb-4">

              {pin.map((digit, index) => (

                <input
                  key={index}
                  id={`pin-${index}`}
                  type="password"
                  maxLength="1"
                  value={digit}
                  onChange={(e)=>handlePinChange(e.target.value,index)}
                  className="w-12 h-12 text-center text-white text-lg rounded-lg bg-black/40 border border-purple-500/30 outline-none focus:border-purple-500"
                />

              ))}

            </div>



            <button
              onClick={confirmWithdrawal}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
            >

              {loading ? "Processing..." : "Confirm Withdrawal"}

            </button>

          </div>

        </div>

      )}



      {/* SUCCESS MODAL */}

      {success && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-gray-900 border border-green-500/30 rounded-2xl p-6 w-[300px] text-center">

            <h3 className="text-green-400 text-lg mb-2">
              Withdrawal Successful
            </h3>

            <p className="text-white/70 text-sm mb-4">
              Your withdrawal request has been submitted.
            </p>

            <button
              onClick={()=>setSuccess(false)}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}