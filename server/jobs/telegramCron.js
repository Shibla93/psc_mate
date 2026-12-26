import cron from "node-cron";
import { env } from "../config/env.js";
import { syncTelegramInbox } from "../services/telegram.service.js";

export const startTelegramSyncCron = () => {
  if (!env.telegramBotToken) return;

  // Poll the user's private Telegram channel inbox every 10 minutes
  cron.schedule(
    "*/10 * * * *",
    async () => {
      try {
        const res = await syncTelegramInbox({
          botToken: env.telegramBotToken,
          channelId: env.telegramChannelId,
        });
        if (res.downloadedPdfs.length > 0 || res.savedNotes.length > 0) {
          console.log(
            `[Telegram Cron] Downloaded ${res.downloadedPdfs.length} PDF(s), saved ${res.savedNotes.length} CA draft note(s).`
          );
        }
      } catch (err) {
        console.error("[Telegram Cron] Sync error:", err.message);
      }
    },
    { timezone: "Asia/Kolkata" }
  );

  console.log(
    "Telegram inbox auto-sync enabled (every 10 min, private channel mode)."
  );
};
