function formatDate(value) {
  if (!value) return "No due date";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}

function toDateTime(value) {
  return value ? new Date(value).toISOString().slice(0, 10) : undefined;
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority ${task.priority.toLowerCase()}`}><span className="sr-only">Priority: </span>{task.priority}</span>
        {task.dueDate ? (
          <time className="task-date" dateTime={toDateTime(task.dueDate)}>{formatDate(task.dueDate)}</time>
        ) : (
          <span className="task-date">No due date</span>
        )}
      </div>
      <h3>{task.title}</h3>
      <p>{task.description || "No description added yet."}</p>
      <div className="task-card-bottom">
        <div className="status-field">
          <label className="sr-only" htmlFor={`status-${task._id}`}>Status for {task.title}</label>
          <select id={`status-${task._id}`} className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`} value={task.status} onChange={(event) => onStatusChange(task, event.target.value)}>
            <option>Todo</option><option>In Progress</option><option>Completed</option>
          </select>
        </div>
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(task)}>Edit<span className="sr-only"> {task.title}</span></button>
          <button type="button" className="delete-button" onClick={() => onDelete(task)}>Delete<span className="sr-only"> {task.title}</span></button>
        </div>
      </div>
    </article>
  );
}
