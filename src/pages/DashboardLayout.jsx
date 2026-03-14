import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen   bg-gradient-to-br from-gray-950 via-gray-900 to-black  text-white">

      {/* SIDEBAR */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* MAIN AREA */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* NAVBAR */}
        <Navbar toggleSidebar={toggleSidebar} userName="user" className="bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-xl shadow-lg" />

        {/* SCROLLABLE DASHBOARD CONTENT */}
        <main className="flex-1 overflow-y-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
}