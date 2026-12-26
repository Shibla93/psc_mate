import {
  addTaskToPlan,
  deletePlanTask,
  getPendingTasksForUser,
  getPlanByDate,
  getPlansInRange,
  getStudySessionsForUser,
  logStudySession,
  togglePlanTask,
  upsertPlanSettings,
} from "../services/planner.service.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getDateKey } from "../utils/dateUtils.js";
import { dateKeySchema } from "../validators/planner.validator.js";

const validateDateParam = (rawDate) => {
  const dateKey = rawDate || getDateKey(new Date());
  const parsed = dateKeySchema.safeParse(dateKey);
  if (!parsed.success) {
    throw new ApiError(400, parsed.error.issues[0].message);
  }
  return parsed.data;
};

export const getDailyPlan = asyncHandler(async (req, res) => {
  const dateKey = validateDateParam(req.query.date);
  const plan = await getPlanByDate({ user: req.user, dateKey });
  res.status(200).json(new ApiResponse(200, "Study plan loaded", { plan }));
});

export const getCalendarPlans = asyncHandler(async (req, res) => {
  const start = validateDateParam(req.query.start);
  const end = validateDateParam(req.query.end);
  const plans = await getPlansInRange({
    userId: req.user._id,
    start,
    end,
  });
  res.status(200).json(new ApiResponse(200, "Calendar plans loaded", { plans }));
});

export const getPendingTasks = asyncHandler(async (req, res) => {
  const tasks = await getPendingTasksForUser(req.user._id);
  res.status(200).json(new ApiResponse(200, "Pending tasks loaded", { tasks }));
});

export const updateDailyPlan = asyncHandler(async (req, res) => {
  const dateKey = validateDateParam(req.params.dateKey);
  const plan = await upsertPlanSettings({
    user: req.user,
    dateKey,
    payload: req.body,
  });
  res.status(200).json(new ApiResponse(200, "Study plan updated", { plan }));
});

export const createPlanTask = asyncHandler(async (req, res) => {
  const dateKey = validateDateParam(req.params.dateKey);
  const plan = await addTaskToPlan({
    user: req.user,
    dateKey,
    payload: req.body,
  });
  res.status(201).json(new ApiResponse(201, "Study task added", { plan }));
});

export const updatePlanTaskStatus = asyncHandler(async (req, res) => {
  const dateKey = validateDateParam(req.params.dateKey);
  const plan = await togglePlanTask({
    userId: req.user._id,
    dateKey,
    taskId: req.params.taskId,
    isCompleted: req.body.isCompleted,
  });
  res.status(200).json(new ApiResponse(200, "Task status updated", { plan }));
});

export const removePlanTask = asyncHandler(async (req, res) => {
  const dateKey = validateDateParam(req.params.dateKey);
  const plan = await deletePlanTask({
    userId: req.user._id,
    dateKey,
    taskId: req.params.taskId,
  });
  res.status(200).json(new ApiResponse(200, "Task removed", { plan }));
});

export const createSession = asyncHandler(async (req, res) => {
  const session = await logStudySession({
    userId: req.user._id,
    payload: req.body,
  });
  res.status(201).json(new ApiResponse(201, "Study session logged", { session }));
});

export const listSessions = asyncHandler(async (req, res) => {
  const dateKey = req.query.date ? validateDateParam(req.query.date) : null;
  const sessions = await getStudySessionsForUser({
    userId: req.user._id,
    dateKey,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Study sessions loaded", { sessions }));
});
