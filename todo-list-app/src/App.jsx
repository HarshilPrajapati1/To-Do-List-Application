
import { Routes, Route, useNavigate, useParams } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";

import useLocalStorage from "./hooks/useLocalStorage";

function AddTaskPage({ onAdd }) {
  const navigate = useNavigate();

  function handleSubmit(formData) {
    onAdd(formData);
    navigate("/tasks");
  }

  return (
    <main className="dashboard-page">
      <TaskForm
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
    </main>
  );
}

function EditTaskPage({ tasks, onUpdate }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const taskId = Number(id);
  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <main className="dashboard-page">
        <h2>Task not found</h2>
        <button onClick={() => navigate("/tasks")}>
          Back to Tasks
        </button>
      </main>
    );
  }

  function handleSubmit(formData) {
    onUpdate(taskId, formData);
    navigate("/tasks");
  }

  return (
    <main className="dashboard-page">
      <TaskForm
        initialTask={task}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/tasks")}
      />
    </main>
  );
}

function App() {
  const [tasks, setTasks] = useLocalStorage("todo_tasks", []);
  const [notifications, setNotifications] = useLocalStorage(
    "todo_notifications",
    []
  );

  function addNotification(type, message) {
    const newNotification = {
      id: Date.now() + Math.random(),
      type,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };

    setNotifications((previous) => [
      newNotification,
      ...previous,
    ]);
  }

  function handleAddTask(formData) {
    const newTask = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);

    addNotification(
      "created",
      `Task "${newTask.title}" was created.`
    );
  }

  function handleUpdateTask(id, updatedData) {
    const existingTask = tasks.find((task) => task.id === id);

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedData }
          : task
      )
    );

    if (existingTask) {
      addNotification(
        "updated",
        `Task "${updatedData.title || existingTask.title}" was updated.`
      );
    }
  }

  function handleDeleteTask(id) {
    const existingTask = tasks.find((task) => task.id === id);

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );

    if (existingTask) {
      addNotification(
        "deleted",
        `Task "${existingTask.title}" was deleted.`
      );
    }
  }

  function handleMarkAllRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function handleClearNotifications() {
    setNotifications([]);
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onClearNotifications={handleClearNotifications}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            }
          />

          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={tasks}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            }
          />

          <Route
            path="/add-task"
            element={<AddTaskPage onAdd={handleAddTask} />}
          />

          <Route
            path="/edit-task/:id"
            element={
              <EditTaskPage
                tasks={tasks}
                onUpdate={handleUpdateTask}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
