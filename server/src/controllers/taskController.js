import mongoose from "mongoose";
import { Task } from "../models/Task.js";
import { taskFields, validateTaskInput } from "../utils/validateTask.js";

function pickTaskFields(body) {
  return Object.fromEntries(
    taskFields.filter((field) => body[field] !== undefined).map((field) => [field, body[field]])
  );
}

function ensureValidId(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid task id");
    error.statusCode = 400;
    throw error;
  }
}

export async function listTasks(request, response) {
  const { status, priority, search } = request.query;
  const query = {};

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (search?.trim()) query.title = { $regex: search.trim(), $options: "i" };

  const tasks = await Task.find(query).sort({ createdAt: -1 }).lean();
  response.json({ data: tasks, count: tasks.length });
}

export async function getTask(request, response) {
  ensureValidId(request.params.id);
  const task = await Task.findById(request.params.id).lean();
  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }
  response.json({ data: task });
}

export async function createTask(request, response) {
  const errors = validateTaskInput(request.body);
  if (Object.keys(errors).length) {
    return response.status(400).json({ message: "Validation failed", errors });
  }

  const task = await Task.create(pickTaskFields(request.body));
  response.status(201).json({ data: task, message: "Task created successfully" });
}

export async function updateTask(request, response) {
  ensureValidId(request.params.id);
  const errors = validateTaskInput(request.body, { partial: true });
  if (Object.keys(errors).length) {
    return response.status(400).json({ message: "Validation failed", errors });
  }

  const task = await Task.findByIdAndUpdate(
    request.params.id,
    { $set: pickTaskFields(request.body) },
    { new: true, runValidators: true }
  ).lean();

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }
  response.json({ data: task, message: "Task updated successfully" });
}

export async function deleteTask(request, response) {
  ensureValidId(request.params.id);
  const task = await Task.findByIdAndDelete(request.params.id).lean();
  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }
  response.json({ data: task, message: "Task deleted successfully" });
}
