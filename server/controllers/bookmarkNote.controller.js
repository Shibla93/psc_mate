import {
  createNoteForUser,
  deleteNoteForUser,
  listBookmarksForUser,
  listNotesForUser,
  toggleBookmarkForUser,
  updateNoteForUser,
} from "../services/bookmarkNote.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const toggleBookmark = asyncHandler(async (req, res) => {
  const result = await toggleBookmarkForUser({
    userId: req.user._id,
    itemType: req.body.itemType,
    itemId: req.body.itemId,
    note: req.body.note,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      result.bookmarked ? "Bookmark saved" : "Bookmark removed",
      result
    )
  );
});

export const getBookmarks = asyncHandler(async (req, res) => {
  const bookmarks = await listBookmarksForUser({
    userId: req.user._id,
    itemType: req.query.itemType,
  });

  res
    .status(200)
    .json(new ApiResponse(200, "Bookmarks loaded", { bookmarks }));
});

export const getNotes = asyncHandler(async (req, res) => {
  const notes = await listNotesForUser({
    userId: req.user._id,
    subjectId: req.query.subjectId,
    search: req.query.search,
  });

  res.status(200).json(new ApiResponse(200, "Notes loaded", { notes }));
});

export const createNote = asyncHandler(async (req, res) => {
  const note = await createNoteForUser({
    userId: req.user._id,
    payload: req.body,
  });

  res.status(201).json(new ApiResponse(201, "Note created", { note }));
});

export const updateNote = asyncHandler(async (req, res) => {
  const note = await updateNoteForUser({
    userId: req.user._id,
    noteId: req.params.id,
    payload: req.body,
  });

  res.status(200).json(new ApiResponse(200, "Note updated", { note }));
});

export const deleteNote = asyncHandler(async (req, res) => {
  await deleteNoteForUser({
    userId: req.user._id,
    noteId: req.params.id,
  });

  res.status(200).json(new ApiResponse(200, "Note deleted"));
});
