import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }


    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/"); // redirect to login page
  };

  // Freeze scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showModal]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex flex-col items-center justify-center px-4 py-10">

      {/* TITLE */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent tracking-tight">
          Great Valley
        </h1>
        <p className="mt-4 text-lg text-gray-300 font-medium">Reset Password</p>
        <p className="text-sm text-gray-500">Enter your new password</p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="w-full max-w-md grid gap-6">
        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white hover:opacity-90 transition">
          Reset Password
        </button>
      </form>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* BACKDROP */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

          {/* MODAL CONTENT */}
          <div className="relative bg-gray-900 border border-gray-700 rounded-2xl p-8 w-[90%] max-w-sm text-center shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-3">Password Reset Successful</h2>
            <p className="text-gray-400 mb-6">
              Your password has been updated successfully.
            </p>
            <button
              onClick={closeModal}
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white hover:opacity-90 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}