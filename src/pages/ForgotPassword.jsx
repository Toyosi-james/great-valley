import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // backend API logic here
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    navigate("/"); // redirect to login page after modal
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
        <p className="mt-4 text-lg text-gray-300 font-medium">Forgot Password</p>
        <p className="text-sm text-gray-500">Enter your email and we’ll send you a reset link</p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="w-full max-w-md grid gap-6">
        <div>
          <label className="text-sm text-gray-400">Username</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
          />
        </div>

        <button className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white hover:opacity-90 transition">
          Send Reset Link
        </button>
      </form>

      <div className="mt-6 text-center text-gray-400 text-sm">
        Remember your password?{" "}
        <Link to="/" className="text-blue-400 hover:underline">Back to Login</Link>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          ></div>

          {/* MODAL CONTENT */}
          <div className="relative bg-gray-900 border border-gray-700 rounded-2xl p-8 w-[90%] max-w-sm text-center shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-3">Email Sent</h2>
            <p className="text-gray-400 text-sm mb-6">
              A password reset link has been sent to your email. Please check your inbox.
            </p>
            <button
              onClick={handleClose}
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white hover:opacity-90 transition"
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}