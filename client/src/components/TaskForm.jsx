import { useEffect, useRef, useState } from "react";

const initialState = { title: "", description: "", priority: "Medium", status: "Todo", dueDate: "" };

export default function TaskForm({ editingTask, onSave, onCancel, busy }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const titleInputRef = useRef(null);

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
      titleInputRef.current?.focus();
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
      <label htmlFor="task-title">Title <span aria-hidden="true">(required)</span></label>
      <input
        ref={titleInputRef}
        id="task-title"
        name="title"
        value={form.title}
        onChange={updateField}
        placeholder="e.g. Review API error handling"
        minLength="3"
        maxLength="120"
        required
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? "task-title-error" : "task-title-help"}
      />
      <p id="task-title-help" className="field-help">Use 3 to 120 characters.</p>
      <label htmlFor="task-description">Description</label>
      <textarea id="task-description" name="description" value={form.description} onChange={updateField} placeholder="Add context, acceptance criteria, or a useful note..." rows="4" maxLength="1000" />
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="task-priority">Priority</label>
          <select id="task-priority" name="priority" value={form.priority} onChange={updateField}><option>Low</option><option>Medium</option><option>High</option></select>
        </div>
        <div className="form-field">
          <label htmlFor="task-status">Status</label>
          <select id="task-status" name="status" value={form.status} onChange={updateField}><option>Todo</option><option>In Progress</option><option>Completed</option></select>
        </div>
      </div>
      <label htmlFor="task-due-date">Due date</label>
      <input id="task-due-date" type="date" name="dueDate" value={form.dueDate} onChange={updateField} />
      {error && <p id="task-title-error" className="form-error" role="alert">{error}</p>}
      <button className="primary-button" disabled={busy}>{busy ? "Saving..." : editingTask ? "Save changes" : "Create task"}</button>
    </form>
  );
}
