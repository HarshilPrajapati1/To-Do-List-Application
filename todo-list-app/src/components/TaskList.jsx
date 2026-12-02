
import TaskCard from "./TaskCard";

function TaskList({ tasks, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-tasks">
        <h3>No tasks yet</h3>
        <p>Start by creating your first task.</p>
      </div>
    );
  }

  return (
    <div className="task-card-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default TaskList;
