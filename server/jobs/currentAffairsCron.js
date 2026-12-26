import cron from "node-cron";
import { env } from "../config/env.js";
import { fetchRssCurrentAffairsDrafts } from "../services/automation.service.js";

export const startCurrentAffairsCron = () => {
  if (!env.enableCaCron) return;

  // Run daily at 06:30 AM IST
  cron.schedule(
    "30 6 * * *",
    async () => {
      try {
        const res = await fetchRssCurrentAffairsDrafts({
          feedUrl: env.defaultCaRssUrl || undefined,
          category: "national",
          limit: 10,
        });
        console.log(
          `[CA Cron] Fetched ${res.createdDrafts} new drafts (${res.skippedDuplicates} duplicates skipped).`
        );
      } catch (err) {
        console.error("[CA Cron] RSS draft fetch failed:", err.message);
      }
    },
    { timezone: "Asia/Kolkata" }
  );

  console.log("Daily Current Affairs RSS draft scheduler enabled (06:30 IST).");
};
