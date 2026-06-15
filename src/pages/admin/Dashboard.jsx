import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get("/admin/stats").then(res => setStats(res.data));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">
        Good Morning, Admin 👋
      </h1>

      {/* STATS CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card title="Total Trips" value={stats.totalTrips} color="blue" />
        <Card title="Active Trips" value={stats.activeTrips} color="green" />
        <Card title="Drivers" value={stats.totalDrivers} color="purple" />
        <Card title="Revenue ₹" value={stats.revenue} color="yellow" />
      </div>

      {/* CHART + ACTIVITY */}
      <div className="grid grid-cols-2 gap-4">

        {/* CHART */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="mb-3 font-semibold">Trips Overview</h2>
          <div className="h-40 flex items-center justify-center text-gray-400">
            📊 Chart coming next
          </div>
        </div>

        {/* RECENT */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="mb-3 font-semibold">Recent Activity</h2>
          <ul className="text-sm text-gray-600">
            <li>✔ Trip #1 created</li>
            <li>✔ Driver approved</li>
            <li>✔ Payment completed</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

function Card({ title, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    yellow: "bg-yellow-100 text-yellow-600",
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow hover:scale-105 transition">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className={`text-2xl font-bold mt-2 ${colors[color]}`}>
        {value || 0}
      </p>
    </div>
  );
}