// Sidebar.jsx

import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Clock3,
  Settings,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Employees",
      path: "/employees",
      icon: <Users size={20} />,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: <FolderKanban size={20} />,
    },
    {
      name: "Time Tracking",
      path: "/timesheet",
      icon: <Clock3 size={20} />,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-gray-200 flex flex-col justify-between">

      {/* Top */}
      <div>

        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-gray-200">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
            P
          </div>

          <div className="ml-3">
            <h1 className="text-xl font-bold text-gray-800">
              PMIS
            </h1>

            <p className="text-xs text-gray-500">
              Management System
            </p>
          </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`
                  flex items-center gap-3
                  px-4 py-3
                  rounded-2xl
                  transition-all duration-200
                  font-medium

                  ${
                    active
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                `}
              >
                {item.icon}

                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="p-4 border-t border-gray-200">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-600 hover:bg-gray-100 transition">
          <Settings size={20} />

          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}