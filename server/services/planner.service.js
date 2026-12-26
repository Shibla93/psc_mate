import mongoose from "mongoose";
import { StudyPlan } from "../models/StudyPlan.js";
import { StudySession } from "../models/StudySession.js";
import { Subject } from "../models/Subject.js";
import { ApiError } from "../utils/ApiError.js";
import { getDateKey } from "../utils/dateUtils.js";

const parseDateKeyToUtc = (dateKey) => new Date(`${dateKey}T00:00:00.000Z`);

const populatePlanQuery = (query) =>
  query
    .populate("selectedSubjectIds", "titleMl titleEn marks")
    .populate("tasks.subjectId", "titleMl titleEn")
    .populate("tasks.chapterId", "titleMl titleEn");

export const getPlanByDate = async ({ user, dateKey }) => {
  const plan = await populatePlanQuery(
    StudyPlan.findOne({ userId: user._id, dateKey })
  ).lean();

  if (!plan) {
    return {
      dateKey,
      targetMinutes: user.dailyTargetMinutes || 180,
      selectedSubjectIds: [],
      tasks: [],
    };
  }

  return plan;
};

export const getPlansInRange = async ({ userId, start, end }) => {
  const plans = await StudyPlan.find({
    userId,
    dateKey: { $gte: start, $lte: end },
  })
    .select("dateKey targetMinutes selectedSubjectIds tasks")
    .lean();

  return plans.map((p) => ({
    dateKey: p.dateKey,
    targetMinutes: p.targetMinutes,
    subjectCount: p.selectedSubjectIds?.length || 0,
    totalTasks: p.tasks?.length || 0,
    completedTasks: p.tasks?.filter((t) => t.isCompleted).length || 0,
  }));
};

export const getPendingTasksForUser = async (userId) => {
  const plans = await StudyPlan.find({
    userId,
    "tasks.isCompleted": false,
  })
    .sort({ dateKey: 1 })
    .populate("tasks.subjectId", "titleMl titleEn")
    .lean();

  const pending = [];
  for (const plan of plans) {
    for (const task of plan.tasks) {
      if (!task.isCompleted) {
        pending.push({
          _id: task._id,
          dateKey: plan.dateKey,
          title: task.title,
          subjectTitleMl: task.subjectId?.titleMl || "",
          targetDate: task.targetDate,
        });
      }
    }
  }
  return pending;
};

const getOrCreatePlan = async ({ user, dateKey }) => {
  let plan = await StudyPlan.findOne({ userId: user._id, dateKey });
  if (!plan) {
    plan = new StudyPlan({
      userId: user._id,
      dateKey,
      planDate: parseDateKeyToUtc(dateKey),
      targetMinutes: user.dailyTargetMinutes || 180,
    });
  }
  return plan;
};

export const upsertPlanSettings = async ({ user, dateKey, payload }) => {
  const plan = await getOrCreatePlan({ user, dateKey });

  if (payload.targetMinutes !== undefined) {
    plan.targetMinutes = payload.targetMinutes;
  }

  if (payload.selectedSubjectIds !== undefined) {
    const validIds = payload.selectedSubjectIds.filter((id) =>
      mongoose.isValidObjectId(id)
    );
    plan.selectedSubjectIds = validIds;
  }

  await plan.save();
  return populatePlanQuery(StudyPlan.findById(plan._id)).lean();
};

export const addTaskToPlan = async ({ user, dateKey, payload }) => {
  const plan = await getOrCreatePlan({ user, dateKey });

  plan.tasks.push({
    title: payload.title,
    subjectId:
      payload.subjectId && mongoose.isValidObjectId(payload.subjectId)
        ? payload.subjectId
        : null,
    chapterId:
      payload.chapterId && mongoose.isValidObjectId(payload.chapterId)
        ? payload.chapterId
        : null,
    targetDate: payload.targetDate ? new Date(payload.targetDate) : null,
    isCompleted: false,
    completedAt: null,
  });

  await plan.save();
  return populatePlanQuery(StudyPlan.findById(plan._id)).lean();
};

export const togglePlanTask = async ({
  userId,
  dateKey,
  taskId,
  isCompleted,
}) => {
  const plan = await StudyPlan.findOne({ userId, dateKey });
  if (!plan) {
    throw new ApiError(404, "Study plan not found for this date");
  }

  const task = plan.tasks.id(taskId);
  if (!task) {
    throw new ApiError(404, "Study task not found");
  }

  task.isCompleted = isCompleted;
  task.completedAt = isCompleted ? new Date() : null;

  await plan.save();
  return populatePlanQuery(StudyPlan.findById(plan._id)).lean();
};

export const deletePlanTask = async ({ userId, dateKey, taskId }) => {
  const plan = await StudyPlan.findOne({ userId, dateKey });
  if (!plan) {
    throw new ApiError(404, "Study plan not found for this date");
  }

  const task = plan.tasks.id(taskId);
  if (!task) {
    throw new ApiError(404, "Study task not found");
  }

  task.deleteOne();
  await plan.save();
  return populatePlanQuery(StudyPlan.findById(plan._id)).lean();
};

export const logStudySession = async ({ userId, payload }) => {
  if (!mongoose.isValidObjectId(payload.subjectId)) {
    throw new ApiError(400, "Invalid subject ID");
  }

  const subjectExists = await Subject.exists({
    _id: payload.subjectId,
    isActive: true,
  });
  if (!subjectExists) {
    throw new ApiError(404, "Subject not found");
  }

  const endedAt = new Date();
  const startedAt = new Date(
    endedAt.getTime() - payload.durationMinutes * 60 * 1000
  );
  const dateKey = payload.dateKey || getDateKey(endedAt);

  const session = await StudySession.create({
    userId,
    subjectId: payload.subjectId,
    chapterId:
      payload.chapterId && mongoose.isValidObjectId(payload.chapterId)
        ? payload.chapterId
        : null,
    dateKey,
    startedAt,
    endedAt,
    durationMinutes: payload.durationMinutes,
    source: payload.source || "timer",
    notes: payload.notes || "",
  });

  return StudySession.findById(session._id)
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .lean();
};

export const getStudySessionsForUser = async ({
  userId,
  dateKey,
  limit = 20,
}) => {
  const filter = { userId };
  if (dateKey) {
    filter.dateKey = dateKey;
  }

  return StudySession.find(filter)
    .sort({ startedAt: -1 })
    .limit(limit)
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .lean();
};
