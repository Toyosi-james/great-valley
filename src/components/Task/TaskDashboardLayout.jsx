import { Outlet } from "react-router-dom";
import TaskSidebar from "./TaskSidebar";

export default function TaskDashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-900">
      <TaskSidebar />
      <main className="w-full flex-1 overflow-y-auto md:ml-64">
        <Outlet />
      </main>
    </div>
  );
}
