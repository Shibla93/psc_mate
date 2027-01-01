import mongoose from "mongoose";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env, validateEnv } from "./config/env.js";
import { startCurrentAffairsCron } from "./jobs/currentAffairsCron.js";
import { startDailyMockTestCron } from "./jobs/dailyMockTestCron.js";
import { startTelegramSyncCron } from "./jobs/telegramCron.js";
import { cleanupBlockedCurrentAffairs } from "./services/automation.service.js";
import { ensureSubjectAndChapterPyqTests } from "./services/pyqSets.service.js";

let server;

const startServer = async () => {
  try {
    validateEnv();
    await connectDB();

    server = app.listen(env.port, () => {
      console.log(`PSC Mate server running in ${env.nodeEnv} mode on port ${env.port}`);
    });

    // Run maintenance and schedulers after listen so cold starts answer student requests faster
    setImmediate(async () => {
      await cleanupBlockedCurrentAffairs();
      await ensureSubjectAndChapterPyqTests();
      startCurrentAffairsCron();
      startDailyMockTestCron();
      startTelegramSyncCron();
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  console.log(`${signal} received. Closing server...`);
  if (server) {
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  } else {
    await mongoose.connection.close();
    process.exit(0);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
