"use client";

import { useState, useEffect } from "react";
import api from "@/utils/api";
import {
  Sun,
  Moon,
  Circle,
  CheckCircle,
  PlusCircle,
  ListChecks,
  CalendarDays,
  FileText,
  Trash2,
  Pencil,
} from "lucide-react";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [flash, setFlash] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  // Edit state
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDeadline, setEditDeadline] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("tasks");
      setTasks(response.data || []);
    } catch (err) {
      setFlash("❌ Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);
      await api.post("tasks", { title, description, deadline });
      setTitle("");
      setDescription("");
      setDeadline("");
      fetchTasks();
    } catch (err) {
      setFlash("❌ Failed to create task.");
    } finally {
      setCreating(false);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await api.put("tasks", {
        id: task.id,
        completed: !task.completed,
      });
      fetchTasks();
    } catch (err) {
      setFlash("❌ Failed to update task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete("tasks", { data: { id } });
      fetchTasks();
    } catch (err) {
      setFlash("❌ Failed to delete task.");
    }
  };

  const startEdit = (task) => {
    setEditingTask(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditDeadline(task.deadline);
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
    setEditDeadline("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put("tasks", {
        id: editingTask,
        title: editTitle,
        description: editDescription,
        deadline: editDeadline,
      });
      cancelEdit();
      fetchTasks();
    } catch (err) {
      setFlash("❌ Failed to update task.");
    }
  };

  const clearCompleted = async () => {
    try {
      const completedTasks = tasks.filter((task) => task.completed);
      await Promise.all(
        completedTasks.map((task) => api.delete("tasks", { data: { id: task.id } }))
      );
      fetchTasks();
    } catch {
      setFlash("❌ Failed to clear completed tasks.");
    }
  };

  const getFilteredTasks = () => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
    >
      <div className="max-w-xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 mt-8">
          <h1 className="text-4xl font-bold tracking-widest">TODO</h1>
          <button onClick={() => setDarkMode(!darkMode)} className="text-2xl">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Flash Messages */}
        {flash && (
          <div className="mb-4 bg-red-100 text-red-700 px-4 py-2 rounded shadow text-sm">
            {flash}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleCreate}
          className={`mb-6 p-4 rounded shadow ${darkMode ? "bg-gray-800" : "bg-white"
            }`}
        >
          <label
            className={`block mb-1 font-semibold ${darkMode ? "text-white" : "text-gray-800"
              }`}
          >
            Task Title
          </label>
          <input
            type="text"
            placeholder="Currently typing"
            className={`w-full p-3 rounded mb-3 outline-none placeholder-gray-400 ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
              }`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={creating}
          />

          <label
            className={`block mb-1 font-semibold ${darkMode ? "text-white" : "text-gray-800"
              }`}
          >
            Description
          </label>
          <textarea
            placeholder="Description"
            className={`w-full p-3 rounded mb-3 outline-none placeholder-gray-400 ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
              }`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={creating}
          ></textarea>

          <label
            className={`block mb-1 font-semibold ${darkMode ? "text-white" : "text-gray-800"
              }`}
          >
            Deadline
          </label>
          <input
            type="date"
            className={`w-full p-3 rounded mb-3 outline-none ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
              }`}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
            disabled={creating}
          />

          <button
            type="submit"
            disabled={creating}
            className={`w-full bg-indigo-600 text-white py-2 rounded flex items-center justify-center gap-2 ${creating ? "opacity-70 cursor-not-allowed" : "hover:bg-indigo-700"
              }`}
          >
            {creating ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Adding...
              </>
            ) : (
              <>
                <PlusCircle size={18} />
                Add Task
              </>
            )}
          </button>
        </form>

        {/* Task List */}
        <div
          className={`rounded shadow ${darkMode ? "bg-gray-800" : "bg-white"
            } p-4 transition-colors`}
        >
          {loading ? (
            <p className="text-center text-gray-400">⏳ Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-center text-gray-400">No tasks available</p>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex justify-between items-start border-b py-4 gap-4 ${darkMode ? "border-gray-700" : "border-gray-200"
                  }`}
              >
                {editingTask === task.id ? (
                  // Edit Form
                  <form onSubmit={handleUpdate} className="flex-1">
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className={`w-full p-2 rounded outline-none ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
                          }`}
                        required
                      />
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className={`w-full p-2 rounded outline-none ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
                          }`}
                        rows="2"
                      />
                      <input
                        type="date"
                        value={editDeadline}
                        onChange={(e) => setEditDeadline(e.target.value)}
                        className={`w-full p-2 rounded outline-none ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
                          }`}
                        required
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  // Task Display
                  <>
                    <div className="flex items-start gap-3 w-full">
                      {task.completed ? (
                        <CheckCircle
                          onClick={() => toggleComplete(task)}
                          className="text-green-500 mt-1 cursor-pointer"
                          size={22}
                        />
                      ) : (
                        <Circle
                          onClick={() => toggleComplete(task)}
                          className="text-gray-400 mt-1 cursor-pointer"
                          size={22}
                        />
                      )}

                      <div className="flex-1">
                        <p
                          className={`font-semibold text-lg break-words ${task.completed ? "line-through text-gray-400" : ""
                            }`}
                        >
                          {task.title}
                        </p>

                        <div className="flex items-center text-sm mt-1 gap-2 text-gray-600 dark:text-gray-400">
                          <CalendarDays size={16} />
                          <span className="font-medium">Deadline:</span>
                          <span>{task.deadline}</span>
                        </div>

                        {task.description && (
                          <div className="flex items-start text-sm mt-2 gap-2 text-gray-600 dark:text-gray-400">
                            <FileText size={16} className="mt-0.5" />
                            <span>{task.description}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(task)}
                        className="p-2 rounded-full transition hover:bg-blue-100 dark:hover:bg-blue-900 group"
                        title="Edit task"
                      >
                        <Pencil
                          size={20}
                          className="text-blue-500 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition"
                        />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-2 rounded-full transition hover:bg-red-100 dark:hover:bg-red-900 group"
                        title="Delete task"
                      >
                        <Trash2
                          size={20}
                          className="text-red-500 group-hover:text-red-700 dark:group-hover:text-red-400 transition"
                        />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <span>{tasks.filter((t) => !t.completed).length} items left</span>
          <div className="flex gap-3">
            <button
              onClick={() => setFilter("all")}
              className={`flex items-center gap-1 ${filter === "all" ? "text-blue-600 font-bold" : ""
                }`}
            >
              <ListChecks size={16} /> All
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`flex items-center gap-1 ${filter === "active" ? "text-blue-600 font-bold" : ""
                }`}
            >
              <Circle size={14} /> Active
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`flex items-center gap-1 ${filter === "completed" ? "text-blue-600 font-bold" : ""
                }`}
            >
              <CheckCircle size={14} /> Completed
            </button>
          </div>
          <button
            onClick={clearCompleted}
            className="text-blue-500 hover:underline"
          >
            Clear Completed
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
