import { Router } from "express";
import {
  createPlanTask,
  getCalendarPlans,
  getDailyPlan,
  getPendingTasks,
  removePlanTask,
  updateDailyPlan,
  updatePlanTaskStatus,
} from "../controllers/planner.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  addTaskSchema,
  toggleTaskSchema,
  upsertPlanSchema,
} from "../validators/planner.validator.js";

const router = Router();

router.use(protect);
router.get("/", getDailyPlan);
router.get("/range", getCalendarPlans);
router.get("/pending", getPendingTasks);
router.put("/:dateKey", validateBody(upsertPlanSchema), updateDailyPlan);
router.post("/:dateKey/tasks", validateBody(addTaskSchema), createPlanTask);
router.patch(
  "/:dateKey/tasks/:taskId",
  validateBody(toggleTaskSchema),
  updatePlanTaskStatus
);
router.delete("/:dateKey/tasks/:taskId", removePlanTask);

export default router;
