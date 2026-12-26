import { Subject } from "../models/Subject.js";
import { getSyllabusTreeForUser } from "../services/syllabus.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getSyllabus = asyncHandler(async (req, res) => {
  const syllabus = await getSyllabusTreeForUser(req.user._id);
  res
    .status(200)
    .json(new ApiResponse(200, "Official LDC syllabus loaded", syllabus));
});

export const getSubjects = asyncHandler(async (_req, res) => {
  const subjects = await Subject.find({ isActive: true })
    .sort({ order: 1 })
    .lean();

  res
    .status(200)
    .json(new ApiResponse(200, "Subjects loaded", { subjects }));
});
