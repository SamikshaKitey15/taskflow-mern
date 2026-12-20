const allowedStatuses = ["Todo", "In Progress", "Completed"];
const allowedPriorities = ["Low", "Medium", "High"];

export function validateTaskInput(input, { partial = false } = {}) {
  const errors = {};
  const body = input ?? {};

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim().length < 3) {
      errors.title = "Title must be at least 3 characters";
    } else if (body.title.trim().length > 120) {
      errors.title = "Title cannot exceed 120 characters";
    }
  }

  if (body.description !== undefined && typeof body.description !== "string") {
    errors.description = "Description must be text";
  } else if (typeof body.description === "string" && body.description.length > 1000) {
    errors.description = "Description cannot exceed 1000 characters";
  }

  if (body.status !== undefined && !allowedStatuses.includes(body.status)) {
    errors.status = "Status must be Todo, In Progress, or Completed";
  }

  if (body.priority !== undefined && !allowedPriorities.includes(body.priority)) {
    errors.priority = "Priority must be Low, Medium, or High";
  }

  if (body.dueDate !== undefined && body.dueDate !== "") {
    const date = new Date(body.dueDate);
    if (Number.isNaN(date.getTime())) {
      errors.dueDate = "Due date must be a valid date";
    }
  }

  return errors;
}

export const taskFields = ["title", "description", "status", "priority", "dueDate"];
