
import { useState, useEffect } from "react";
import TaskCard from "./TaskCard";
import API from "../api/axios";

function Dashboard({ activePage }) {
    

  // Store tasks
  const [tasks, setTasks] = useState([]);
  const [aiTitle, setAiTitle] = useState("");
const [aiSteps, setAiSteps] = useState([]);
const [aiLoading, setAiLoading] = useState(false);
const [aiError, setAiError] = useState("");
const handleAIBreakdown = async () => {
  if (!aiTitle.trim()) {
    setAiError("Please enter a task title");
    return;
  }

  try {
    setAiLoading(true);
    setAiError("");
    setAiSteps([]);

    const response = await API.post("/ai/breakdown", {
      title: aiTitle
    });

    setAiSteps(response.data.steps);

  } catch (error) {
    setAiError(
      error.response?.data?.message || "AI breakdown failed"
    );
  } finally {
    setAiLoading(false);
  }
};
  const [loading, setLoading] = useState(true);
const [apiError, setApiError] = useState("");
// Load tasks from MongoDB
useEffect(() => {
  async function fetchTasks() {
    try {
      setLoading(true);
      setApiError("");

      const response = await API.get("/tasks");

      setTasks(response.data.tasks);
    } catch (error) {
      setApiError(
        error.response?.data?.message || "Failed to load tasks"
      );
    } finally {
      setLoading(false);
    }
  }

  fetchTasks();
}, []);

  // Control task form visibility
  const [showForm, setShowForm] = useState(false);

  // Store form values
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [category, setCategory] = useState("Study");
  const [filterCategory, setFilterCategory] = useState("All");
  const [description, setDescription] = useState("");

  // Add new task
 async function handleAddTask(e) {
  e.preventDefault();

  try {
    const response = await API.post("/tasks", {
      title,
      description,
      priority,
      status: "Pending",
      deadline,
      category
    });

    setTasks([...tasks, response.data.task]);

    setTitle("");
    setPriority("Medium");
    setDeadline("");
    setShowForm(false);
    setCategory("Study");
    setDescription("");
  } catch (error) {
    alert(
      error.response?.data?.message || "Failed to create task"
    );
  }
}
  // Delete a task
async function handleDeleteTask(id) {
  try {
    await API.delete(`/tasks/${id}`);

    setTasks(tasks.filter(task => task._id !== id));
  } catch (error) {
    alert(
      error.response?.data?.message || "Failed to delete task"
    );
  }
}

  // Edit a task
  async function handleEditTask(task) {
  const updatedTitle = prompt("Enter new task title:", task.title);

  if (updatedTitle && updatedTitle.trim()) {
    try {
      const response = await API.put(`/tasks/${task._id}`, {
        title: updatedTitle.trim()
      });

      setTasks(tasks.map(item =>
        item._id === task._id ? response.data.task : item
      ));
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to update task"
      );
    }
  }
}

  // Change task status
async function handleStatusChange(id, newStatus) {
  try {
    const response = await API.put(`/tasks/${id}`, {
      status: newStatus
    });

    setTasks(tasks.map(task =>
      task._id === id ? response.data.task : task
    ));
  } catch (error) {
    alert(
      error.response?.data?.message || "Failed to update task status"
    );
  }
}
  const filteredTasks = tasks
  .filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )
  .filter((task) =>
  activePage !== "Completed" || task.status === "Completed"
)
  .filter((task) =>
    filterStatus === "All" || task.status === filterStatus
  )
  .filter((task) =>
    filterCategory === "All" || task.category === filterCategory
  )
  .sort((a, b) => {
    if (sortBy === "alphabetical") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "deadline") {
      return a.deadline.localeCompare(b.deadline);
    }

    return 0;
  });


  
return (
  <div className="dashboard">

    {/* DASHBOARD PAGE */}
    {activePage === "Dashboard" && (
      <>
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your productivity overview.</p>
          </div>

          <button
            className="add-task-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "+ Add New Task"}
          </button>
        </div>

        {/* ADD TASK FORM */}
        {showForm && (
          <form className="task-form" onSubmit={handleAddTask}>
            <h2>Create New Task</h2>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Study">Study</option>
              <option value="Projects">Projects</option>
              <option value="Health">Health</option>
            </select>

            <button type="submit">Save Task</button>
          </form>
        )}

        {/* STATISTICS */}
        <div className="stats-container">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <h2>
              {tasks.filter(task => task.status === "Completed").length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <h2>
              {tasks.filter(task => task.status === "Pending").length}
            </h2>
          </div>

          <div className="stat-card">
            <h3>Productivity</h3>
            <h2>
              {tasks.length === 0
                ? 0
                : Math.round(
                    (tasks.filter(task => task.status === "Completed").length /
                      tasks.length) * 100
                  )}%
            </h2>
          </div>

        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${
                tasks.length === 0
                  ? 0
                  : (tasks.filter(task => task.status === "Completed").length /
                      tasks.length) * 100
              }%`
            }}
          />
        </div>
      </>
    )}

    {/* MY TASKS AND COMPLETED PAGES */}
    {(activePage === "My Tasks" || activePage === "Completed") && (
      <div className="tasks-section">

        <h1>
          {activePage === "Completed" ? "Completed Tasks" : "My Tasks"}
        </h1>

        {loading && <p>Loading your tasks...</p>}

        {apiError && (
          <p className="error-message">{apiError}</p>
        )}

        <div className="task-controls">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="deadline">Deadline</option>
          </select>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Projects">Projects</option>
            <option value="Health">Health</option>
          </select>

        </div>

        {!loading && !apiError && filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found.</h3>
            <p>
              You haven't added any tasks yet, or no tasks match your filters.
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
              onStatusChange={handleStatusChange}
            />
          ))
        )}

      </div>
    )}

    {/* AI ASSISTANT PAGE */}
    {activePage === "AI Assistant" && (
      <div className="ai-assistant">

        <h1>AI Task Assistant</h1>

        <p>Break a large task into smaller actionable steps.</p>

        <input
          type="text"
          placeholder="Enter your task title..."
          value={aiTitle}
          onChange={(e) => setAiTitle(e.target.value)}
        />

        <button
          onClick={handleAIBreakdown}
          disabled={aiLoading}
        >
          {aiLoading ? "Generating..." : "Break Down Task"}
        </button>

        {aiError && (
          <p className="error-message">{aiError}</p>
        )}

        {aiSteps.length > 0 && (
          <div>
            <h3>Generated Steps</h3>
            <ol>
              {aiSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        )}

      </div>
    )}

    {/* SETTINGS PAGE */}
{activePage === "Settings" && (
  <div className="settings-page">
    <h1>Settings</h1>
    <p>Manage your account information.</p>

    <div className="settings-card">
      <h3>Account Details</h3>
      <p>
        <strong>Name:</strong>{" "}
        {JSON.parse(localStorage.getItem("user") || "{}").name}
      </p>
      <p>
        <strong>Email:</strong>{" "}
        {JSON.parse(localStorage.getItem("user") || "{}").email}
      </p>
    </div>
  </div>
)}

  </div>
);
}
export default Dashboard;
