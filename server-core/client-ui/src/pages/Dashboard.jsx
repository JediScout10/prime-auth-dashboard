// Premium dark dashboard
// (same logic, just styled like modern SaaS platform)

import { useEffect, useState, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    const res = await axios.get("/profile");
    setProfile(res.data);
  };

  const fetchTasks = async () => {
    const res = await axios.get("/tasks");
    setTasks(res.data);
  };

  const createTask = async (e) => {
    e.preventDefault();
    await axios.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await axios.put(`/tasks/${task._id}`, {
      status: task.status === "pending" ? "completed" : "pending",
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, []);

  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) =>
      filter === "all" ? true : task.status === filter
    );

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-10">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-5 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-xl mb-8">
          <h2 className="text-xl mb-4">
            Welcome, {profile?.name}
          </h2>

          <form onSubmit={createTask}>
            <input
              type="text"
              placeholder="Task Title"
              className="w-full mb-3 p-3 rounded bg-[#2a2a2a] border border-gray-700"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Description"
              className="w-full mb-3 p-3 rounded bg-[#2a2a2a] border border-gray-700"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button className="bg-red-600 px-5 py-2 rounded hover:bg-red-700">
              Add Task
            </button>
          </form>
        </div>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 p-3 rounded bg-[#1a1a1a] border border-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="p-3 rounded bg-[#1a1a1a] border border-gray-700"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="bg-[#1a1a1a] p-5 rounded-xl flex justify-between items-center"
            >
              <div>
                <h3 className={`text-lg font-semibold ${task.status === "completed" ? "line-through text-gray-500" : ""}`}>
                  {task.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {task.description}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => toggleStatus(task)}
                  className="bg-blue-600 px-4 py-1 rounded"
                >
                  Toggle
                </button>
                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-600 px-4 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
