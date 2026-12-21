export default function FilterBar({ filters, onChange, count }) {
  function update(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="filter-bar">
      <div className="search-wrap" role="search">
        <label className="sr-only" htmlFor="task-search">Search tasks</label>
        <span aria-hidden="true">⌕</span>
        <input id="task-search" type="search" value={filters.search} onChange={(event) => update("search", event.target.value)} placeholder="Search tasks..." />
      </div>
      <div className="filter-field">
        <label className="sr-only" htmlFor="filter-status">Filter by status</label>
        <select id="filter-status" value={filters.status} onChange={(event) => update("status", event.target.value)}><option value="">All statuses</option><option>Todo</option><option>In Progress</option><option>Completed</option></select>
      </div>
      <div className="filter-field">
        <label className="sr-only" htmlFor="filter-priority">Filter by priority</label>
        <select id="filter-priority" value={filters.priority} onChange={(event) => update("priority", event.target.value)}><option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option></select>
      </div>
      <span className="result-count" role="status" aria-live="polite">{count} {count === 1 ? "task" : "tasks"}</span>
    </div>
  );
}
