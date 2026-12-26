import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { sanitizeRequest } from "./middleware/sanitize.middleware.js";
import adminRoutes from "./routes/admin.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import authRoutes from "./routes/auth.routes.js";
import bookmarkRoutes from "./routes/bookmark.routes.js";
import currentAffairRoutes from "./routes/currentAffair.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import healthRoutes from "./routes/health.routes.js";
import noteRoutes from "./routes/note.routes.js";
import plannerRoutes from "./routes/planner.routes.js";
import progressRoutes from "./routes/progress.routes.js";
import revisionRoutes from "./routes/revision.routes.js";
import sessionRoutes from "./routes/session.routes.js";
import syllabusRoutes from "./routes/syllabus.routes.js";
import testRoutes from "./routes/test.routes.js";

const app = express();

const isLocalhostOrigin = (origin) =>
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (env.allowedOrigins.includes(origin)) return callback(null, true);
      if (env.nodeEnv === "development" && isLocalhostOrigin(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(sanitizeRequest);

if (env.nodeEnv === "development") {
  app.use(morgan("dev"));
}

app.use("/api/v1", apiLimiter);
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/syllabus", syllabusRoutes);
app.use("/api/v1/progress", progressRoutes);
app.use("/api/v1/planner", plannerRoutes);
app.use("/api/v1/sessions", sessionRoutes);
app.use("/api/v1/revisions", revisionRoutes);
app.use("/api/v1/tests", testRoutes);
app.use("/api/v1/current-affairs", currentAffairRoutes);
app.use("/api/v1/bookmarks", bookmarkRoutes);
app.use("/api/v1/notes", noteRoutes);
app.use("/api/v1/analytics", analyticsRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
