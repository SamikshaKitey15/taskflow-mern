import { useEffect, useMemo, useState } from "react";
import FilterBar from "./components/FilterBar";
import StatCard from "./components/StatCard";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import { taskApi } from "./services/taskApi";
import "./styles.css";

const emptyFilters = { search: "", status: "", priority: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const response = await taskApi.list(filters);
      setTasks(response.data);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(loadTasks, filters.search ? 250 : 0);
    return () => clearTimeout(timer);
  }, [filters.search, filters.status, filters.priority]);

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "Todo").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length
  }), [tasks]);

  async function saveTask(payload) {
    setBusy(true);
    setError("");
    try {
      if (editingTask) {
        await taskApi.update(editingTask._id, payload);
        setNotice("Task updated successfully.");
        setEditingTask(null);
      } else {
        await taskApi.create(payload);
        setNotice("Task created successfully.");
      }
      await loadTasks();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
      setTimeout(() => setNotice(""), 3000);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    try {
      await taskApi.remove(task._id);
      setNotice("Task deleted successfully.");
      await loadTasks();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  async function changeStatus(task, status) {
    try {
      await taskApi.update(task._id, { status });
      await loadTasks();
    } catch (statusError) {
      setError(statusError.message);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar"><div className="brand"><span className="brand-mark">TF</span><span>TaskFlow</span></div><span className="topbar-note">Personal work, made visible</span></header>
      <main className="page-content">
        <section className="hero"><div><p className="eyebrow">Thursday, stay in motion</p><h1>Good work starts<br /><em>with clarity.</em></h1><p className="hero-copy">A calm space to plan your priorities, keep momentum, and close the loop.</p></div><div className="hero-orb"><span>◌</span></div></section>
        <section className="stats-grid"><StatCard label="All tasks" value={stats.total} tone="purple" /><StatCard label="To do" value={stats.todo} tone="peach" /><StatCard label="In progress" value={stats.progress} tone="blue" /><StatCard label="Completed" value={stats.completed} tone="green" /></section>
        {notice && <div className="notice">✓ {notice}</div>}
        {error && <div className="error-banner">{error}</div>}
        <div className="workspace-grid">
          <section className="tasks-panel"><div className="section-heading"><div><p className="eyebrow">Your workspace</p><h2>Tasks</h2></div><span className="live-dot">● Live</span></div><FilterBar filters={filters} onChange={setFilters} count={tasks.length} />
            {loading ? <div className="empty-state"><div className="loader" />Loading your tasks...</div> : tasks.length === 0 ? <div className="empty-state"><span className="empty-icon">✦</span><h3>No tasks found</h3><p>Create a task or adjust your filters to get moving.</p></div> : <div className="task-list">{tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={setEditingTask} onDelete={deleteTask} onStatusChange={changeStatus} />)}</div>}
          </section>
          <TaskForm editingTask={editingTask} onSave={saveTask} onCancel={() => setEditingTask(null)} busy={busy} />
        </div>
      </main>
      <footer>TaskFlow <span>•</span> Built for focused progress</footer>
    </div>
  );
}
