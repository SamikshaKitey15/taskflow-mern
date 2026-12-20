import { useEffect, useState } from "react";

const initialState = { title: "", description: "", priority: "Medium", status: "Todo", dueDate: "" };

export default function TaskForm({ editingTask, onSave, onCancel, busy }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editingTask ? {
      title: editingTask.title,
      description: editingTask.description || "",
      priority: editingTask.priority,
      status: editingTask.status,
      dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ""
    } : initialState);
    setError("");
  }, [editingTask]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.title.trim().length < 3) {
      setError("Add a title with at least 3 characters.");
      return;
    }
    setError("");
    await onSave({ ...form, title: form.title.trim() });
    if (!editingTask) setForm(initialState);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingTask ? "Update task" : "New work item"}</p>
          <h2>{editingTask ? "Edit this task" : "Capture the next step"}</h2>
        </div>
        {editingTask && <button type="button" className="ghost-button" onClick={onCancel}>Cancel</button>}
      </div>
      <label>Title<input name="title" value={form.title} onChange={updateField} placeholder="e.g. Review API error handling" maxLength="120" /></label>
      <label>Description<textarea name="description" value={form.description} onChange={updateField} placeholder="Add context, acceptance criteria, or a useful note..." rows="4" maxLength="1000" /></label>
      <div className="form-grid">
        <label>Priority<select name="priority" value={form.priority} onChange={updateField}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={updateField}><option>Todo</option><option>In Progress</option><option>Completed</option></select></label>
      </div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={updateField} /></label>
      {error && <p className="form-error">{error}</p>}
      <button className="primary-button" disabled={busy}>{busy ? "Saving..." : editingTask ? "Save changes" : "Create task"}</button>
    </form>
  );
}
