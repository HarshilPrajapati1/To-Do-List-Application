
import DashboardCards from "../components/DashboardCards";
import TaskList from "../components/TaskList";

function Dashboard({ tasks = [], onDelete, onUpdate }) {
  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 3);

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-label">WORKSPACE</p>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            Manage your daily tasks and stay organized.
          </p>
        </div>

        <div className="dashboard-date">
          <span>Today</span>
          <strong>
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </strong>
        </div>
      </header>

      <section className="dashboard-overview">
        <div className="section-heading">
          <div>
            <h2>Overview</h2>
            <p>Your task statistics at a glance.</p>
          </div>
        </div>

        <DashboardCards tasks={tasks} />
      </section>

      <section className="recent-tasks-section">
        <div className="section-heading">
          <h2>Recent Tasks</h2>
          <p>Your three most recently created tasks.</p>
        </div>

        <TaskList
          tasks={recentTasks}
          onDelete={onDelete}
          onUpdate={onUpdate}

        />
      </section>
    </main>
  );
}

export default Dashboard;
