import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      minlength: [3, "Task title must be at least 3 characters"],
      maxlength: [120, "Task title cannot exceed 120 characters"]
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
      default: ""
    },
    status: {
      type: String,
      enum: {
        values: ["Todo", "In Progress", "Completed"],
        message: "Status must be Todo, In Progress, or Completed"
      },
      default: "Todo"
    },
    priority: {
      type: String,
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Priority must be Low, Medium, or High"
      },
      default: "Medium"
    },
    dueDate: {
      type: Date,
      validate: {
        validator: (value) => !value || !Number.isNaN(new Date(value).getTime()),
        message: "Due date must be a valid date"
      }
    }
  },
  { timestamps: true }
);

taskSchema.index({ status: 1, priority: 1, createdAt: -1 });

export const Task = mongoose.model("Task", taskSchema);
