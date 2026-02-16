import { useEffect, useState, useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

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

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      
      {/* Top Bar */}
      <div className="border-b border-gray-800 px-10 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-wide">
          Prime Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-10">

        {/* Welcome Card */}
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-lg mb-10">
          <h2 className="text-xl font-medium text-gray-300">
            Welcome back,
          </h2>
          <p className="text-3xl font-bold mt-2">
            {profile?.name}
          </p>
        </div>

        {/* Create Task Section */}
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl shadow-lg mb-10">
          <h3 className="text-lg font-semibold mb-6">
            Create New Task
          </h3>

          <form onSubmit={createTask}>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Task title"
                className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Description"
                className="p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button className="mt-5 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg transition">
              Add Task
            </button>
          </form>
        </div>

        {/* Task List */}
        <div>
          <h3 className="text-lg font-semibold mb-6">
            Your Tasks
          </h3>

          {tasks.length === 0 && (
            <p className="text-gray-500">
              No tasks yet. Create your first one.
            </p>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="bg-gray-900 border border-gray-800 p-5 rounded-2xl shadow-md hover:border-red-600 transition"
              >
                <h4 className="text-lg font-semibold">
                  {task.title}
                </h4>

                <p className="text-gray-400 mt-2 text-sm">
                  {task.description}
                </p>

                <div className="mt-4 text-xs text-gray-500">
                  Status: {task.status}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
