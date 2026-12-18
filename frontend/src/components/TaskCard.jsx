
function TaskCard({ task, onDelete, onEdit, onStatusChange }) {
  return (
    <div className="task-card">

      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p>Category: {task.category}</p>
      <p>Description: {task.description}</p>
      <p>Status: {task.status}</p>
      <p>
        Deadline: {new Date(task.deadline).toLocaleDateString()}
      </p>

      <div className="task-actions">

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button onClick={() => onEdit(task)}>
          Edit
        </button>

        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;
