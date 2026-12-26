import cron from "node-cron";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { autoGenerateMockTestAdmin } from "../services/automation.service.js";
import { getDateKey } from "../utils/dateUtils.js";

export const runDailyMockTestJob = async () => {
  const todayKey = getDateKey(new Date());
  const titleMl = `Daily LDC Mock — ${todayKey}`;

  const alreadyExists = await MockTest.exists({ titleMl });
  if (alreadyExists) {
    console.log(`[Daily Mock Cron] "${titleMl}" already exists. Skipping.`);
    return { skipped: true, reason: "already_exists" };
  }

  const availableQuestions = await Question.countDocuments({
    isActive: true,
    isVerified: true,
  });
  if (availableQuestions === 0) {
    console.log(
      "[Daily Mock Cron] No verified questions in Question Bank yet. Skipping (never generating fake questions)."
    );
    return { skipped: true, reason: "no_verified_questions" };
  }

  const targetCount = Math.min(env.dailyMockQuestionCount, availableQuestions);
  const res = await autoGenerateMockTestAdmin({
    payload: {
      titleMl,
      testType: "full_mock",
      subjectId: null,
      questionCount: targetCount,
      durationMinutes: env.dailyMockDurationMin,
      negativeMark: 0.33,
      category: "all",
      isPublished: true,
    },
    adminId: null,
  });

  console.log(
    `[Daily Mock Cron] Auto-published "${titleMl}" with ${res.selectedQuestionCount} verified questions (${env.dailyMockDurationMin} min timer).`
  );
  return { skipped: false, testId: res.test._id, count: res.selectedQuestionCount };
};

export const startDailyMockTestCron = () => {
  if (!env.enableDailyMockCron) return;

  // Run daily at 06:00 AM IST
  cron.schedule(
    "0 6 * * *",
    async () => {
      try {
        await runDailyMockTestJob();
      } catch (err) {
        console.error("[Daily Mock Cron] Failed:", err.message);
      }
    },
    { timezone: "Asia/Kolkata" }
  );

  console.log(
    `Daily Mock Test auto-publisher enabled (06:00 IST, ${env.dailyMockQuestionCount} Qs / ${env.dailyMockDurationMin} min).`
  );
};
