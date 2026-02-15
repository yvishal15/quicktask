import { useEffect, useState } from "react";
import API from "../services/api";
import { Pie } from "react-chartjs-2";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const userId = localStorage.getItem("userId");
    const res = await fetch(`http://localhost:8000/user-stats/${userId}`);
    setStats(await res.json());
  };

  if (!stats) return <div>Loading...</div>;

  const data = {
    labels: ["Completed", "Pending"],
    datasets: [{
      data: [stats.completed, stats.pending]
    }]
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total Tasks: {stats.total_tasks}</p>
      <Pie data={data} />
    </div>
  );
}
