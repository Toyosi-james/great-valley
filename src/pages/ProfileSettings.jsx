import { useState, useEffect } from "react";

export default function ProfileSettings() {
  const [formData, setFormData] = useState({
    firstName: " ",
    lastName: " ",
    email: " ",
    phone : " ",
    // password: "",
    // confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Profile update payload:", formData);
    // TODO: Send update API call here
    alert("Profile updated successfully! (mock alert)");
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <h1 className="text-3xl font-extrabold mb-8 text-blue-400">Profile Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          <div>
            <label className="text-sm text-white/70">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
            />
          </div>

        
          <div>
            <label className="text-sm text-white/70">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
            />
          </div>
        </div>

        
        <div>
          <label className="text-sm text-white/70">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
          />
        </div>

        
        <div>
          <label className="text-sm text-white/70">Phone number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
          />
        </div>

    
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6"> */}
          {/* <div>
            <label className="text-sm text-white/70">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="New Password"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
            />
          </div>
          <div>
            <label className="text-sm text-white/70">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 backdrop-blur-md px-4 py-3 text-white placeholder-white/50 focus:border-white focus:outline-none transition"
            />
          </div>
        </div> */}

        <button
          type="submit"
          className="w-full rounded-xl bg-purple-600 hover:bg-purple-700 py-3 text-white font-medium transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
