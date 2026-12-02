
import { useState, useRef } from "react";
import { FiSave, FiX } from "react-icons/fi";

function TaskForm({ initialTask = null, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: initialTask?.title || "",
    description: initialTask?.description || "",
    category: initialTask?.category || "",
    priority: initialTask?.priority || "",
    dueDate: initialTask?.dueDate || "",
    status: initialTask?.status || "Pending",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Task title is required.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.priority) {
      newErrors.priority = "Please select a priority.";
    }

    if (
      !formData.dueDate ||
      Number.isNaN(Date.parse(formData.dueDate))
    ) {
      newErrors.dueDate = "Please select a valid due date.";
    }

    if (!formData.status) {
      newErrors.status = "Please select a status.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    if (onSubmit) {
      onSubmit(formData);
    } else {
      alert("Form validation successful.");
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <section className="task-form-section">
      <div className="task-form-heading">
        <div>
          <p className="dashboard-label">TASK MANAGEMENT</p>
          <h2>{initialTask ? "Edit Task" : "Add New Task"}</h2>
          <p>Create and organize your daily tasks.</p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-group full-width">
          <label htmlFor="title">Task Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Enter task description (optional)"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select category</option>
            <option value="Personal">Personal</option>
            <option value="Office">Office</option>
            <option value="Learning">Learning</option>
            <option value="Other">Other</option>
          </select>
          {errors.category && (
            <span className="form-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority *</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="">Select priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          {errors.priority && (
            <span className="form-error">{errors.priority}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date *</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
          />
          {errors.dueDate && (
            <span className="form-error">{errors.dueDate}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          {errors.status && (
            <span className="form-error">{errors.status}</span>
          )}
        </div>

        <div className="form-actions full-width">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            <FiX />
            Cancel
          </button>

          <button type="submit" className="save-btn" disabled={isSubmitting}>
            <FiSave />
            {isSubmitting
              ? "Saving..."
              : initialTask
                ? "Update Task"
                : "Save Task"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
