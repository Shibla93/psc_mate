import mongoose from "mongoose";
import { Bookmark } from "../models/Bookmark.js";
import { Chapter } from "../models/Chapter.js";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { Note } from "../models/Note.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { ApiError } from "../utils/ApiError.js";

const ITEM_MODEL_MAP = {
  Chapter,
  Question,
  CurrentAffair,
};

export const toggleBookmarkForUser = async ({
  userId,
  itemType,
  itemId,
  note,
}) => {
  if (!mongoose.isValidObjectId(itemId)) {
    throw new ApiError(400, "Invalid item ID");
  }

  const TargetModel = ITEM_MODEL_MAP[itemType];
  const exists = await TargetModel.exists({ _id: itemId });
  if (!exists) {
    throw new ApiError(404, `${itemType} not found`);
  }

  const existing = await Bookmark.findOne({ userId, itemType, itemId });
  if (existing) {
    await existing.deleteOne();
    return { bookmarked: false, bookmark: null };
  }

  const bookmark = await Bookmark.create({
    userId,
    itemType,
    itemId,
    note: note || "",
  });

  return { bookmarked: true, bookmark: bookmark.toJSON() };
};

export const listBookmarksForUser = async ({ userId, itemType }) => {
  const filter = { userId };
  if (itemType && ["Chapter", "Question", "CurrentAffair"].includes(itemType)) {
    filter.itemType = itemType;
  }

  return Bookmark.find(filter)
    .sort({ createdAt: -1 })
    .populate("itemId")
    .lean();
};

export const listNotesForUser = async ({ userId, subjectId, search }) => {
  const filter = { userId };
  if (subjectId && mongoose.isValidObjectId(subjectId)) {
    filter.subjectId = subjectId;
  }
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), "i");
    filter.$or = [{ title: regex }, { content: regex }, { tags: regex }];
  }

  return Note.find(filter)
    .sort({ isPinned: -1, updatedAt: -1 })
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .lean();
};

export const createNoteForUser = async ({ userId, payload }) => {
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

  const note = await Note.create({
    userId,
    subjectId: payload.subjectId,
    chapterId:
      payload.chapterId && mongoose.isValidObjectId(payload.chapterId)
        ? payload.chapterId
        : null,
    title: payload.title,
    content: payload.content,
    tags: payload.tags || [],
    isPinned: Boolean(payload.isPinned),
  });

  return Note.findById(note._id)
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .lean();
};

export const updateNoteForUser = async ({ userId, noteId, payload }) => {
  if (!mongoose.isValidObjectId(noteId)) {
    throw new ApiError(400, "Invalid note ID");
  }

  const note = await Note.findOne({ _id: noteId, userId });
  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  const fields = ["subjectId", "chapterId", "title", "content", "tags", "isPinned"];
  for (const field of fields) {
    if (payload[field] !== undefined) {
      note[field] = payload[field];
    }
  }

  await note.save();
  return Note.findById(note._id)
    .populate("subjectId", "titleMl titleEn")
    .populate("chapterId", "titleMl titleEn")
    .lean();
};

export const deleteNoteForUser = async ({ userId, noteId }) => {
  if (!mongoose.isValidObjectId(noteId)) {
    throw new ApiError(400, "Invalid note ID");
  }

  const deleted = await Note.findOneAndDelete({ _id: noteId, userId });
  if (!deleted) {
    throw new ApiError(404, "Note not found");
  }
  return deleted;
};
