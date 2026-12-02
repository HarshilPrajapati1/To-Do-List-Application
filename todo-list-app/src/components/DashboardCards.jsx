
import {
  FiList,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiTrendingUp,
} from "react-icons/fi";

function DashboardCards({ tasks = [] }) {
  // Get today's date in YYYY-MM-DD format
  const today = [
    new Date().getFullYear(),
    String(new Date().getMonth() + 1).padStart(2, "0"),
    String(new Date().getDate()).padStart(2, "0"),
  ].join("-");

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const totalTasks = safeTasks.length;

  const completedTasks = safeTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = safeTasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const overdueTasks = safeTasks.filter((task) => {
    if (!task.dueDate || task.status === "Completed") {
      return false;
    }

    // Task form stores dates in YYYY-MM-DD format
    return /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) &&
      task.dueDate < today;
  }).length;

  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const statistics = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: <FiList />,
      color: "purple",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: <FiCheckCircle />,
      color: "green",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: <FiClock />,
      color: "orange",
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      icon: <FiAlertCircle />,
      color: "red",
    },
    {
      title: "Completion",
      value: `${completionPercentage}%`,
      icon: <FiTrendingUp />,
      color: "blue",
    },
  ];

  return (
    <div className="dashboard-stats">
      {statistics.map((item) => (
        <div className="stat-card" key={item.title}>
          <div className={`stat-icon ${item.color}`}>
            {item.icon}
          </div>

          <div>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
