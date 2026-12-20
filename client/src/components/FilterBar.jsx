export default function FilterBar({ filters, onChange, count }) {
  function update(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className="filter-bar">
      <div className="search-wrap"><span>⌕</span><input value={filters.search} onChange={(event) => update("search", event.target.value)} placeholder="Search tasks..." /></div>
      <select value={filters.status} onChange={(event) => update("status", event.target.value)}><option value="">All statuses</option><option>Todo</option><option>In Progress</option><option>Completed</option></select>
      <select value={filters.priority} onChange={(event) => update("priority", event.target.value)}><option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option></select>
      <span className="result-count">{count} {count === 1 ? "task" : "tasks"}</span>
    </div>
  );
}
