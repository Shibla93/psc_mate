import mongoose from "mongoose";
import { Chapter } from "../models/Chapter.js";
import { Revision } from "../models/Revision.js";
import { ApiError } from "../utils/ApiError.js";

const addDays = (date, days) =>
  new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

const populateRevision = (query) =>
  query
    .populate("subjectId", "titleMl titleEn marks")
    .populate("topicId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn");

export const createRevisionForUser = async ({ userId, payload }) => {
  if (!mongoose.isValidObjectId(payload.chapterId)) {
    throw new ApiError(400, "Invalid chapter ID");
  }

  const chapter = await Chapter.findOne({
    _id: payload.chapterId,
    isActive: true,
  }).lean();
  if (!chapter) {
    throw new ApiError(404, "Chapter not found");
  }

  const existing = await Revision.findOne({
    userId,
    chapterId: chapter._id,
  });
  if (existing) {
    throw new ApiError(409, "This chapter is already in your revision tracker");
  }

  const scheduleDays =
    payload.scheduleDays?.length ? [...payload.scheduleDays].sort((a, b) => a - b) : [1, 3, 7, 30];

  const now = new Date();
  const nextRevisionDate = payload.startImmediately
    ? now
    : addDays(now, scheduleDays[0]);

  const revision = await Revision.create({
    userId,
    subjectId: chapter.subjectId,
    topicId: chapter.topicId,
    chapterId: chapter._id,
    scheduleDays,
    currentStepIndex: 0,
    nextRevisionDate,
    status: payload.startImmediately ? "due" : "scheduled",
  });

  return populateRevision(Revision.findById(revision._id)).lean();
};

export const listRevisionsForUser = async ({ userId, filter = "all" }) => {
  const now = new Date();
  const query = { userId };

  if (filter === "due") {
    query.status = { $ne: "mastered" };
    query.nextRevisionDate = { $lte: now };
  } else if (filter === "upcoming") {
    query.status = { $ne: "mastered" };
    query.nextRevisionDate = { $gt: now };
  } else if (filter === "needs_revision") {
    query.needsExtraRevision = true;
    query.status = { $ne: "mastered" };
  } else if (filter === "mastered") {
    query.status = "mastered";
  }

  const revisions = await populateRevision(
    Revision.find(query).sort({ nextRevisionDate: 1 })
  ).lean();

  const allUserRevs = await Revision.find({ userId })
    .select("status nextRevisionDate needsExtraRevision")
    .lean();

  const stats = {
    total: allUserRevs.length,
    dueCount: allUserRevs.filter(
      (r) => r.status !== "mastered" && new Date(r.nextRevisionDate) <= now
    ).length,
    upcomingCount: allUserRevs.filter(
      (r) => r.status !== "mastered" && new Date(r.nextRevisionDate) > now
    ).length,
    needsExtraCount: allUserRevs.filter(
      (r) => r.status !== "mastered" && r.needsExtraRevision
    ).length,
    masteredCount: allUserRevs.filter((r) => r.status === "mastered").length,
  };

  const enriched = revisions.map((rev) => ({
    ...rev,
    isDue:
      rev.status !== "mastered" && new Date(rev.nextRevisionDate) <= now,
  }));

  return { stats, revisions: enriched };
};

export const completeRevisionAttempt = async ({
  userId,
  revisionId,
  payload,
}) => {
  if (!mongoose.isValidObjectId(revisionId)) {
    throw new ApiError(400, "Invalid revision ID");
  }

  const revision = await Revision.findOne({ _id: revisionId, userId });
  if (!revision) {
    throw new ApiError(404, "Revision item not found");
  }

  const now = new Date();
  revision.history.push({
    revisedAt: now,
    confidence: payload.confidence,
    notes: payload.notes || "",
  });
  revision.lastRevisedAt = now;

  if (payload.confidence === "low") {
    revision.needsExtraRevision = true;
    revision.nextRevisionDate = addDays(now, 1);
    revision.status = "scheduled";
  } else {
    if (payload.confidence === "high") {
      revision.needsExtraRevision = false;
    }

    const nextStep = revision.currentStepIndex + 1;
    if (nextStep >= revision.scheduleDays.length) {
      revision.currentStepIndex = revision.scheduleDays.length - 1;
      revision.status = "mastered";
    } else {
      revision.currentStepIndex = nextStep;
      revision.nextRevisionDate = addDays(now, revision.scheduleDays[nextStep]);
      revision.status = "scheduled";
    }
  }

  await revision.save();
  return populateRevision(Revision.findById(revision._id)).lean();
};

export const updateRevisionConfig = async ({
  userId,
  revisionId,
  payload,
}) => {
  if (!mongoose.isValidObjectId(revisionId)) {
    throw new ApiError(400, "Invalid revision ID");
  }

  const revision = await Revision.findOne({ _id: revisionId, userId });
  if (!revision) {
    throw new ApiError(404, "Revision item not found");
  }

  if (payload.scheduleDays !== undefined) {
    revision.scheduleDays = [...payload.scheduleDays].sort((a, b) => a - b);
    if (revision.currentStepIndex >= revision.scheduleDays.length) {
      revision.currentStepIndex = revision.scheduleDays.length - 1;
    }
  }

  if (payload.nextRevisionDate !== undefined) {
    const parsedDate = new Date(payload.nextRevisionDate);
    if (Number.isNaN(parsedDate.getTime())) {
      throw new ApiError(400, "Invalid revision date");
    }
    revision.nextRevisionDate = parsedDate;
    if (revision.status === "mastered") {
      revision.status = "scheduled";
    }
  }

  if (payload.needsExtraRevision !== undefined) {
    revision.needsExtraRevision = payload.needsExtraRevision;
  }

  await revision.save();
  return populateRevision(Revision.findById(revision._id)).lean();
};

export const deleteRevisionForUser = async ({ userId, revisionId }) => {
  if (!mongoose.isValidObjectId(revisionId)) {
    throw new ApiError(400, "Invalid revision ID");
  }

  const deleted = await Revision.findOneAndDelete({ _id: revisionId, userId });
  if (!deleted) {
    throw new ApiError(404, "Revision item not found");
  }
  return deleted;
};
