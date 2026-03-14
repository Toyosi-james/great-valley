import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUser } from "react-icons/fa";

export default function Profile() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    accountId: ""
  });

  // Backend ready
  useEffect(() => {

    const fetchUser = async () => {

      // Example backend response
      const data = {
        fullName: "Toyosi James",
        email: "Toyosi@email.com",
        phone: "+2348123456789",
        gender: "Female",
        accountId: "GVX839201"
      };

      setUser(data);

      // Later replace with:
      // const res = await fetch("/api/user/profile");
      // const data = await res.json();
      // setUser(data);

    };

    fetchUser();

  }, []);

  return (
    <div className="min-h-screen  bg-gray-950 text-white px-6 py-10">

      <div className="max-w-full ">

        {/* Header */}
        <div className="flex items-center gap-3 mb-10   ">

          {/* <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 transition"
          >
            <FaArrowLeft />
          </button> */}

          {/* <h1 className="text-2xl font-bold text-blue-400">
            User Profile
          </h1> */}

        </div>

        {/* Profile Card */}
        <div className="md:p-8 pt-0 shadow-xl min-h-fit">

          {/* Avatar */}
          <div className="flex flex-col items-center mb-8">

            <div className="w-20 h-20 rounded-full bg-purple-600 border-neutral-50 flex items-center justify-center text-2xl font-bold">
              {user.fullName.charAt(0)}
            </div>

            <p className="mt-3 text-gray-300">
              {user.fullName}
            </p>

          </div>

          {/* Profile Info */}
          <div className="md:space-y-10 space-y-17">

            <ProfileItem label="Full Name" value={user.fullName} />
            <ProfileItem label="Email" value={user.email} />
            <ProfileItem label="Phone Number" value={user.phone} />
            <ProfileItem label="Gender" value={user.gender} />
            <ProfileItem label="Account ID" value={user.accountId} />

          </div>

          {/* Back Button */}
          <div className="flex items-center justify-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-12 w-40  bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
          >
            Back 
          </button></div>

        </div>

      </div>

    </div>
  );
}

function ProfileItem({ label, value }) {
  return (
    <div className="flex justify-between border-b border-gray-800 pb-3">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}