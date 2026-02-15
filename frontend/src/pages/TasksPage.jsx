import { useEffect, useState } from "react";
import httpClient from "../services/httpClient";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function TasksPage() {
  const [tasksList, setTasksList] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    loadTasks();
  }, [filterStatus]);

  const loadTasks = async () => {
    const response = await httpClient.get("/tasks", {
      params: { status: filterStatus }
    });
    setTasksList(response.data);
  };

  return (
    <div>
      <h2>Your Tasks</h2>

      <select onChange={(e) => setFilterStatus(e.target.value)}>
        <option value="">All</option>
        <option value="Todo">Todo</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <TaskForm refreshTasks={loadTasks} />

      {tasksList.map((task) => (
        <TaskCard
          key={task._id}
          taskData={task}
          refreshTasks={loadTasks}
        />
      ))}
    </div>
  );
}
