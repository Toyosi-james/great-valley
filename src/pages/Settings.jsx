// Settings.jsx
import { useState } from "react";

export default function Settings() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSave = () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Call API to save the new password
    console.log({ password, confirmPassword });
    alert("Password updated successfully!");
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl  text-blue-400 font-extrabold mb-6">Settings</h1>

      <div className="space-y-4 max-w-md">
        {/* Create Password */}
        <div>
          <label className="block mb-1 text-sm font-semibold">Change Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md p-2 bg-neutral-800 text-white border border-neutral-700"
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block mb-1 text-sm font-semibold">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-md p-2 bg-neutral-800 text-white border border-neutral-700"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md font-semibold"
        >
          Save
        </button>
      </div>
    </div>
  );
}
