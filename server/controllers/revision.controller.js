import {
  completeRevisionAttempt,
  createRevisionForUser,
  deleteRevisionForUser,
  listRevisionsForUser,
  updateRevisionConfig,
} from "../services/revision.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createRevision = asyncHandler(async (req, res) => {
  const revision = await createRevisionForUser({
    userId: req.user._id,
    payload: req.body,
  });
  res
    .status(201)
    .json(new ApiResponse(201, "Topic added to revision tracker", { revision }));
});

export const getRevisions = asyncHandler(async (req, res) => {
  const data = await listRevisionsForUser({
    userId: req.user._id,
    filter: req.query.filter || "all",
  });
  res.status(200).json(new ApiResponse(200, "Revisions loaded", data));
});

export const completeRevision = asyncHandler(async (req, res) => {
  const revision = await completeRevisionAttempt({
    userId: req.user._id,
    revisionId: req.params.id,
    payload: req.body,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Revision logged", { revision }));
});

export const updateRevision = asyncHandler(async (req, res) => {
  const revision = await updateRevisionConfig({
    userId: req.user._id,
    revisionId: req.params.id,
    payload: req.body,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Revision schedule updated", { revision }));
});

export const deleteRevision = asyncHandler(async (req, res) => {
  await deleteRevisionForUser({
    userId: req.user._id,
    revisionId: req.params.id,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Removed from revision tracker"));
});
