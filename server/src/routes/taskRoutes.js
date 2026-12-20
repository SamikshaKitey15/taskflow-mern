import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask
} from "../controllers/taskController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.route("/").get(asyncHandler(listTasks)).post(asyncHandler(createTask));
router
  .route("/:id")
  .get(asyncHandler(getTask))
  .patch(asyncHandler(updateTask))
  .delete(asyncHandler(deleteTask));

export default router;
