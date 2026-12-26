import { getStudentDashboardData } from "../services/dashboard.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const dashboardData = await getStudentDashboardData(req.user);

  res
    .status(200)
    .json(new ApiResponse(200, "Dashboard data loaded", dashboardData));
});
