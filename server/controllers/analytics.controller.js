import { getStudentAnalytics } from "../services/analytics.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAnalytics = asyncHandler(async (req, res) => {
  const analytics = await getStudentAnalytics(req.user._id);
  res
    .status(200)
    .json(new ApiResponse(200, "Performance analytics loaded", analytics));
});
