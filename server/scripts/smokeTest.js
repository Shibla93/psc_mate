import assert from "node:assert/strict";
import mongoose from "mongoose";
import app from "../app.js";
import { connectDB } from "../config/db.js";
import { validateEnv } from "../config/env.js";
import {
  Bookmark,
  Note,
  Revision,
  StudentProgress,
  StudyPlan,
  StudySession,
  Subscription,
  User,
} from "../models/index.js";

const requestJson = async (baseUrl, path, { method = "GET", token, body } = {}) => {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  return { status: res.status, data };
};

const runSmokeTest = async () => {
  validateEnv();
  await connectDB();

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/api/v1`;
  const testEmail = `smoke_${Date.now()}@example.com`;
  let userId = null;

  try {
    // 1. Health check
    const health = await requestJson(baseUrl, "/health");
    assert.equal(health.status, 200);
    assert.equal(health.data.data.database, "connected");

    // 2. Register student
    const reg = await requestJson(baseUrl, "/auth/register", {
      method: "POST",
      body: {
        name: "Smoke Test Aspirant",
        email: testEmail,
        password: "Password123!",
        preferredLanguage: "ml",
      },
    });
    assert.equal(reg.status, 201);
    const token = reg.data.data.token;
    userId = reg.data.data.user._id;
    assert.equal(reg.data.data.user.role, "student");
    assert.equal("password" in reg.data.data.user, false);

    // 3. NoSQL operator injection attempt blocked/sanitized on login
    const nosqlLogin = await requestJson(baseUrl, "/auth/login", {
      method: "POST",
      body: { email: { $ne: "" }, password: "Password123!" },
    });
    assert.equal(nosqlLogin.status, 400);

    // 4. RBAC guard blocks student from /admin/stats
    const adminBlocked = await requestJson(baseUrl, "/admin/stats", { token });
    assert.equal(adminBlocked.status, 403);

    // 5. Syllabus & Progress
    const syllabus = await requestJson(baseUrl, "/syllabus", { token });
    assert.equal(syllabus.status, 200);
    assert.ok(syllabus.data.data.summary.totalChapters >= 272);
    const subjectId = syllabus.data.data.subjects[0]._id;
    const chapterId = syllabus.data.data.subjects[0].topics[0].topics[0].chapters[0]._id;

    const prog = await requestJson(baseUrl, `/progress/${chapterId}`, {
      method: "PUT",
      token,
      body: { status: "completed", priority: "high", personalNote: "Smoke note" },
    });
    assert.equal(prog.status, 200);
    assert.equal(prog.data.data.progress.status, "completed");

    // 6. Planner & Study Session
    const today = new Date().toISOString().slice(0, 10);
    const taskRes = await requestJson(baseUrl, `/planner/${today}/tasks`, {
      method: "POST",
      token,
      body: { title: "Smoke task", subjectId },
    });
    assert.equal(taskRes.status, 201);

    const sessionRes = await requestJson(baseUrl, "/sessions", {
      method: "POST",
      token,
      body: { subjectId, durationMinutes: 30, source: "manual" },
    });
    assert.equal(sessionRes.status, 201);

    // 7. Revision tracker
    const revRes = await requestJson(baseUrl, "/revisions", {
      method: "POST",
      token,
      body: { chapterId, startImmediately: true },
    });
    assert.equal(revRes.status, 201);

    // 8. Notes & Bookmarks
    const noteRes = await requestJson(baseUrl, "/notes", {
      method: "POST",
      token,
      body: { subjectId, title: "Smoke Note", content: "Kerala PSC facts" },
    });
    assert.equal(noteRes.status, 201);

    const bmRes = await requestJson(baseUrl, "/bookmarks/toggle", {
      method: "POST",
      token,
      body: { itemType: "Chapter", itemId: chapterId },
    });
    assert.equal(bmRes.status, 200);
    assert.equal(bmRes.data.data.bookmarked, true);

    // 9. Dashboard & Analytics reflect real DB updates
    const dash = await requestJson(baseUrl, "/dashboard", { token });
    assert.equal(dash.status, 200);
    assert.equal(dash.data.data.syllabusSummary.completedChapters, 1);

    const analytics = await requestJson(baseUrl, "/analytics", { token });
    assert.equal(analytics.status, 200);
    assert.equal(analytics.data.data.streakHistory.currentStreakDays, 1);

    // 10. Tests & Current Affairs endpoints respond cleanly
    const tests = await requestJson(baseUrl, "/tests", { token });
    assert.equal(tests.status, 200);
    const ca = await requestJson(baseUrl, "/current-affairs", { token });
    assert.equal(ca.status, 200);

    console.log("ALL SMOKE CHECKS PASSED (10/10 modules verified).");
  } finally {
    if (userId) {
      await Promise.all([
        Bookmark.deleteMany({ userId }),
        Note.deleteMany({ userId }),
        Revision.deleteMany({ userId }),
        StudySession.deleteMany({ userId }),
        StudyPlan.deleteMany({ userId }),
        StudentProgress.deleteMany({ userId }),
        Subscription.deleteMany({ userId }),
        User.deleteOne({ _id: userId }),
      ]);
    }
    await new Promise((resolve) => server.close(resolve));
    await mongoose.connection.close();
  }
};

runSmokeTest().catch((err) => {
  console.error("Smoke test failed:", err);
  process.exit(1);
});
