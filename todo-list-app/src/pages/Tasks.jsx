
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

import { filterTasks, sortTasks } from "../utils/taskHelpers";

function Tasks({ tasks = [], onDelete, onUpdate }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    status: "All",
    priority: "All",
    category: "All",
    dueDate: "All",
  });

  const [sortBy, setSortBy] = useState("latest");

  const filteredTasks = useMemo(() => {
    const filtered = filterTasks(tasks || [], search, filters);
    return sortTasks(filtered, sortBy);
  }, [tasks, search, filters, sortBy]);

  function resetFilters() {
    setSearch("");

    setFilters({
      status: "All",
      priority: "All",
      category: "All",
      dueDate: "All",
    });

    setSortBy("latest");
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-label">WORKSPACE</p>
          <h1>All Tasks</h1>
          <p className="dashboard-subtitle">
            Search, filter and organize your tasks.
          </p>
        </div>

        <button
          className="save-btn"
          onClick={() => navigate("/add-task")}
        >
          + Add New Task
        </button>
      </header>

      <section className="recent-tasks-section">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filters={filters}
          setFilters={setFilters}
        />

        <div className="task-toolbar">
          <div>
            <h2>Your Tasks</h2>
            <p>
              Showing {filteredTasks.length} of {tasks.length} tasks
            </p>
          </div>

          <div className="sort-group">
            <label htmlFor="sort-tasks">Sort by:</label>

            <select
              id="sort-tasks"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Latest Created</option>
              <option value="oldest">Oldest Created</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="alphabetical">Alphabetically</option>
            </select>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-tasks">
            <h3>No tasks found</h3>
            <p>
              Try changing your search or filters.
            </p>

            <button
              className="cancel-btn"
              onClick={resetFilters}
            >
              Clear Search & Filters
            </button>
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onDelete={onDelete}
            onUpdate={onUpdate}

          />
        )}
      </section>
    </main>
  );
}

export default Tasks;
