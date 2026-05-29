// Navbar.jsx

import { Bell, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-50">

      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          PMIS Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Manage projects and teams efficiently
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        

        {/* Notification */}
        <button className="relative w-11 h-11 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center">
          <Bell size={20} className="text-gray-600" />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="hidden sm:flex items-center gap-3 bg-gray-100 px-3 py-2 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
            P
          </div>

          <div>
            

            <p className="text-xs text-gray-500">
              Admin
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="
            px-4 py-2
            rounded-xl
            bg-red-500
            text-white
            text-sm
            font-medium
            hover:bg-red-600
            transition
            shadow-sm
          "
        >
          Logout
        </button>
      </div>
    </header>
  );
}