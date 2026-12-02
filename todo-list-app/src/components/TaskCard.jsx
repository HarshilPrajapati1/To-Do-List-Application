
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiEdit2,
  FiTrash2,
  FiCalendar,
} from "react-icons/fi";

import ConfirmDialog from "./ConfirmDialog";

function TaskCard({ task, onDelete, onUpdate }) {
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] = useState(false);

  const priorityClass = (task.priority || "").toLowerCase();

  const statusClass = (task.status || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

  function handleConfirmDelete() {
    onDelete(task.id);
    setShowConfirm(false);
  }

  function handleStatusChange(event) {
    onUpdate(task.id, {
      status: event.target.value,
    });
  }

  return (
    <>
      <article
        className={`task-card ${
          task.status === "Completed" ? "completed-task" : ""
        }`}
      >
        <div className="task-card-top">
          <div>
            <span className={`task-priority ${priorityClass}`}>
              {task.priority} Priority
            </span>

            <span className="task-category">
              {task.category}
            </span>
          </div>

          <span className={`task-status ${statusClass}`}>
            {task.status}
          </span>
        </div>

        <div className="task-card-content">
          <h3>{task.title}</h3>

          <p>
            {task.description || "No description available"}
          </p>
        </div>

        <div className="task-card-bottom">
          <div className="task-due-date">
            <FiCalendar />
            <span>
              Due: {task.dueDate || "Not set"}
            </span>
          </div>

          <div className="task-actions">
            <select
              className="task-status-select"
              value={task.status || "Pending"}
              onChange={handleStatusChange}
              aria-label={`Change status of ${task.title}`}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              type="button"
              className="task-edit-btn"
              title="Edit Task"
              onClick={() =>
                navigate(`/edit-task/${task.id}`)
              }
            >
              <FiEdit2 />
            </button>

            <button
              type="button"
              className="task-delete-btn"
              title="Delete Task"
              onClick={() => setShowConfirm(true)}
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      </article>

      <ConfirmDialog
        isOpen={showConfirm}
        taskTitle={task.title}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}

export default TaskCard;
