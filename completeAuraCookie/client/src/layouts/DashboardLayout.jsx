import { Outlet } from "react-router-dom";
import DashboardSidebar from "../pages/DashboardSidebar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r">
        <DashboardSidebar />
      </aside>

      <main className="flex-1">
        <header className="h-16 bg-white border-b">{/* Header */}</header>

        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default DashboardLayout;
