import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error,setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!formData.email || !formData.password){
      setError("Please enter your email and password")
      return
    }

    console.log("Login payload:", formData);

    // later backend can return:
    // setError("Incorrect password")
    // setError("Email does not exist")
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex flex-col items-center justify-center px-4 py-10">

      <div className="text-center mb-8">

  <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent tracking-tight">
    Great Valley
  </h1>

  <p className="mt-4 text-lg text-gray-300 font-medium">
    Welcome Back
  </p>

  <p className="text-sm text-gray-500">
    Sign in to your account
  </p>

</div>

      <form onSubmit={handleSubmit} className="w-full max-w-md grid gap-6">

        <InputField label="Username" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
        <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" />

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <div className="text-right">
          <Link to="/forgot-password" className="text-blue-400 text-sm hover:underline">
            Forgot password?
          </Link>
        </div>

        <button className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 py-3 font-semibold text-white hover:opacity-90 transition">
          Sign in
        </button>
      </form>

      <div className="mt-6 text-center text-gray-400 text-sm">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-blue-400 hover:underline">
          Create one
        </Link>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <label className="text-sm text-gray-400">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition"
      />
    </div>
  );
}