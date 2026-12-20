function formatDate(value) {
  if (!value) return "No due date";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
        <span className="task-date">{formatDate(task.dueDate)}</span>
      </div>
      <h3>{task.title}</h3>
      <p>{task.description || "No description added yet."}</p>
      <div className="task-card-bottom">
        <select className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`} value={task.status} onChange={(event) => onStatusChange(task, event.target.value)} aria-label={`Status for ${task.title}`}>
          <option>Todo</option><option>In Progress</option><option>Completed</option>
        </select>
        <div className="card-actions"><button onClick={() => onEdit(task)}>Edit</button><button className="delete-button" onClick={() => onDelete(task)}>Delete</button></div>
      </div>
    </article>
  );
}
