import { useEffect, useState } from "react";

import {
  Users,
  FolderKanban,
  Activity,
  Clock3,
  CheckCircle,
  Timer,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import StatsCard from "../components/dashboard/StatsCard";



export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalProjects: 0,
    activeProjects: 0,
    totalHours: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/dashboard"
      );

      const data = await res.json();

      setStats(data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      <Sidebar />

      <div className="flex-1 overflow-y-auto">

        <Navbar />

        {/* HERO */}
        <div className="p-6">
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-3xl p-8 text-white shadow-lg">

            <h1 className="text-3xl font-bold">
              Dashboard Analytics 📊
            </h1>

            <p className="mt-2 text-indigo-100">
              Monitor projects, employees, tasks and productivity.
            </p>

          </div>
        </div>

        {/* STATS */}
        <div className="px-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          <StatsCard
            title="Employees"
            value={stats.totalEmployees}
            icon={<Users />}
            color="bg-indigo-500"
          />

          <StatsCard
            title="Projects"
            value={stats.totalProjects}
            icon={<FolderKanban />}
            color="bg-cyan-500"
          />

          <StatsCard
            title="Active Projects"
            value={stats.activeProjects}
            icon={<Activity />}
            color="bg-green-500"
          />

    

          <StatsCard
            title="Total Hours"
            value={stats.totalHours}
            icon={<Clock3 />}
            color="bg-purple-500"
          />

        </div>

       
      </div>
    </div>
  );
}