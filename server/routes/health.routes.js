import { Router } from "express";
import mongoose from "mongoose";
import { ApiResponse } from "../utils/ApiResponse.js";

const router = Router();

const dbStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

router.get("/", (_req, res) => {
  const readyState = mongoose.connection.readyState;

  res.status(200).json(
    new ApiResponse(200, "PSC Mate API is running", {
      service: "psc-mate-server",
      database: dbStates[readyState] || "unknown",
      timestamp: new Date().toISOString(),
    })
  );
});

export default router;
